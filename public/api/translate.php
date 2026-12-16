<?php
/*
  Translates one piece of the Gospel text with Hypa, for the Gospel page's "Select Language" box.

  POST /api/translate.php   body: {"lang": "ja", "text": "<English text>"}
  reply:                    {"translation": "..."}

  - Only accepts text from gospel-strings.json and languages from languages.json.
  - Each answer is saved in server-private/cache/, so Hypa is asked only ONCE per piece
    of text per language. After the first visitor, every language loads instantly.
  - The Hypa key is read from server-private/config.php, which is outside the website
    folder, so it can never be downloaded.
*/

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

function reply($status, $data) {
    http_response_code($status);
    echo json_encode($data, JSON_UNESCAPED_UNICODE);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') reply(405, ['error' => 'Use POST']);

$input = json_decode(file_get_contents('php://input'), true);
$lang = isset($input['lang']) ? (string) $input['lang'] : '';
$text = isset($input['text']) ? trim((string) $input['text']) : '';

$languages = json_decode(file_get_contents(__DIR__ . '/languages.json'), true);
$allowed = json_decode(file_get_contents(__DIR__ . '/gospel-strings.json'), true);
if (!isset($languages[$lang])) reply(400, ['error' => 'Unknown language']);
if (!in_array($text, $allowed, true)) reply(400, ['error' => 'Only the Gospel text can be translated']);

// server-private/ sits next to the website folder on IONOS
// server-private/ sits next to the website folder, or inside it (locked by its own .htaccess)
$private = is_dir(dirname(__DIR__, 2) . '/server-private') ? dirname(__DIR__, 2) . '/server-private' : dirname(__DIR__) . '/server-private';
$cacheDir = $private . '/cache';
if (!is_dir($cacheDir)) @mkdir($cacheDir, 0750, true);
$cacheFile = $cacheDir . '/gospel-' . preg_replace('/[^A-Za-z0-9-]/', '', $lang) . '.json';

// Already translated? Answer straight from the cache.
$cache = is_file($cacheFile) ? (json_decode(file_get_contents($cacheFile), true) ?: []) : [];
if (isset($cache[$text])) reply(200, ['translation' => $cache[$text]]);

$config = is_file($private . '/config.php') ? require $private . '/config.php' : [];
$apiKey = $config['HYPA_API_KEY'] ?? '';
if ($apiKey === '') reply(500, ['error' => 'Translation is not set up yet (missing Hypa key)']);

@set_time_limit(180);

// Asks Hypa for one translation. Returns the text, or null on failure ($status says why).
function ask_hypa($apiKey, $text, $target, &$status) {
    $ch = curl_init('https://api.hypaintelligence.com/v2/developer/mt');
    curl_setopt_array($ch, [
        CURLOPT_POST => true,
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_TIMEOUT => 60,
        CURLOPT_HTTPHEADER => [
            'Content-Type: application/json',
            'Accept: text/event-stream',
            'x-api-key: ' . $apiKey,
        ],
        CURLOPT_POSTFIELDS => json_encode([
            'provider' => 'auto',
            'text' => $text,
            'source_lang' => 'English',
            'target_lang' => $target,
            'stream' => false,
        ]),
    ]);
    $body = curl_exec($ch);
    $status = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);
    if ($body === false || $status >= 400) return null;

    // Hypa answers as "data: {...}" lines; the translation is in choices[0].message.content
    $out = '';
    $trimmed = ltrim($body);
    if ($trimmed !== '' && $trimmed[0] === '{') {
        $json = json_decode($body, true);
        $out = $json['response']['translated_text'] ?? ($json['choices'][0]['message']['content'] ?? '');
    } else {
        foreach (preg_split('/\r?\n/', $body) as $line) {
            if (strpos($line, 'data:') !== 0) continue;
            $event = json_decode(trim(substr($line, 5)), true);
            if (is_string($event)) $event = json_decode($event, true);
            if (!is_array($event)) continue;
            if (isset($event['choices'][0]['message']['content'])) $out = $event['choices'][0]['message']['content'];
            elseif (isset($event['choices'][0]['delta']['content'])) $out .= $event['choices'][0]['delta']['content'];
            elseif (isset($event['response']['translated_text'])) $out = $event['response']['translated_text'];
        }
    }
    return trim((string) $out);
}

// Tidy small slips: wrapping quotes, or a full stop added where the English has none.
function clean_translation($english, $text) {
    $out = trim($text);
    if (preg_match('/^["“«].*["”»]$/su', $out) && !preg_match('/^["“«]/u', $english)) {
        $out = trim(preg_replace('/^["“«]|["”»]$/u', '', $out));
    }
    if (!preg_match('/[.!?:;,]$/', trim($english))) $out = trim(preg_replace('/[.。]+$/u', '', $out));
    return $out;
}

// Same checks as scripts/hypa.mjs: returns why a translation looks broken, or null if it looks fine.
function translation_problem($english, $text) {
    if ($text === '') return 'empty';
    if (strpos($text, "\u{FFFD}") !== false) return 'garbled characters';
    if (strpos($text, "\n") !== false && strpos($english, "\n") === false) return 'explanation instead of a translation';
    if (preg_match('/\b(translat\w*|final translation|combining these)\b/i', $text)) return 'explanation in English';

    $scripts = ['Latin', 'Cyrillic', 'Greek', 'Arabic', 'Hebrew', 'Devanagari', 'Bengali', 'Han', 'Hiragana',
        'Katakana', 'Hangul', 'Thai', 'Ethiopic', 'Tamil', 'Telugu', 'Gujarati', 'Gurmukhi', 'Kannada',
        'Malayalam', 'Sinhala', 'Khmer', 'Lao', 'Myanmar', 'Georgian', 'Armenian', 'Tibetan'];
    $counts = [];
    preg_match_all('/\p{L}/u', $text, $letters);
    foreach ($letters[0] as $ch) {
        $group = 'Other';
        foreach ($scripts as $name) {
            if (preg_match('/\p{' . $name . '}/u', $ch)) {
                $group = in_array($name, ['Han', 'Hiragana', 'Katakana'], true) ? 'CJK' : $name;
                break;
            }
        }
        $counts[$group] = ($counts[$group] ?? 0) + 1;
    }
    $latin = $counts['Latin'] ?? 0;
    $others = array_diff_key($counts, ['Latin' => 0]);
    if (count($others) > 1) return 'letters from several alphabets';
    if (count($others) === 1 && $latin > reset($others)) return 'stray letters from another alphabet';

    preg_match_all('/\p{L}+/u', mb_strtolower($text, 'UTF-8'), $w);
    $words = $w[0];
    for ($n = 3; $n <= 6; $n++) {
        $seen = [];
        for ($i = 0; $i + $n <= count($words); $i++) {
            $key = implode(' ', array_slice($words, $i, $n));
            $seen[$key] = ($seen[$key] ?? 0) + 1;
            if ($seen[$key] >= 4) return 'the same words repeated over and over';
        }
    }
    $en = mb_strlen($english, 'UTF-8');
    $len = mb_strlen($text, 'UTF-8');
    if ($latin >= array_sum($others) && $en > 60) {
        if ($len < $en * 0.45) return 'much shorter than the English';
        if ($len > $en * 2.5) return 'much longer than the English';
    }
    if ($en <= 60 && $len > $en * 3 + 25) return 'much longer than the English';
    return null;
}

// Long paragraphs come back summarised, so they are sent a few sentences at a time.
function split_for_translation($text) {
    if (mb_strlen($text, 'UTF-8') <= 280) return [$text];
    preg_match_all('/[^.!?]+[.!?]+["”’]?\s*|[^.!?]+$/u', $text, $m);
    $chunks = [];
    $current = '';
    foreach ($m[0] as $sentence) {
        if ($current !== '' && mb_strlen($current . $sentence, 'UTF-8') > 280) { $chunks[] = trim($current); $current = ''; }
        $current .= $sentence;
    }
    if (trim($current) !== '') $chunks[] = trim($current);
    return $chunks ?: [$text];
}

$parts = [];
foreach (split_for_translation($text) as $chunk) {
    $good = null;
    for ($try = 1; $try <= 3 && $good === null; $try++) {
        $status = 0;
        $answer = ask_hypa($apiKey, $chunk, $languages[$lang], $status);
        if ($answer === null) {
            reply($status === 429 ? 429 : 502, ['error' => 'Hypa could not translate right now', 'status' => $status]);
        }
        $answer = clean_translation($chunk, $answer);
        if (translation_problem($chunk, $answer) === null) $good = $answer;
    }
    // Never save a translation that looks broken: the page keeps that part in English
    if ($good === null) reply(502, ['error' => 'The translation came back wrong; showing English for this part']);
    $parts[] = $good;
}
$translation = implode(' ', $parts);

// Save it (locked, so two visitors at once can't overwrite each other)
$fp = fopen($cacheFile, 'c+');
if ($fp && flock($fp, LOCK_EX)) {
    $current = json_decode(stream_get_contents($fp), true) ?: [];
    $current[$text] = $translation;
    ftruncate($fp, 0);
    rewind($fp);
    fwrite($fp, json_encode($current, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT));
    fflush($fp);
    flock($fp, LOCK_UN);
}
if ($fp) fclose($fp);

reply(200, ['translation' => $translation]);

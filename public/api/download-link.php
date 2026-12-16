<?php
/*
  Gives a private, short-lived download link for a paid MP3.
  Called by the thank-you page PayPal sends buyers to (/dlx1045-verified-download/<song>).

  POST /api/download-link.php   body: {"song": "yoruba"}
  reply: {"url": "/api/download.php?t=..."}   or  {"error": "missing" | "unknown" | "limit"}

  - The MP3s stay in server-private/songs/ (not reachable from a browser); only these links reach them.
  - Each link works for 2 hours and for at most 5 downloads.
  - At most 10 links a day per visitor, so the page can't be used to hand out the songs in bulk.
  NOTE: PayPal tells this website nothing about the payment, so this cannot check that the
  visitor actually paid. See README "PayPal" for how to add a real payment check later.
*/

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Robots-Tag: noindex');

function reply($status, $data) {
    http_response_code($status);
    echo json_encode($data);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') reply(405, ['error' => 'Use POST']);

$input = json_decode(file_get_contents('php://input'), true);
$song = is_array($input) ? (string) ($input['song'] ?? '') : '';

// server-private/ sits next to the website folder, or inside it (locked by its own .htaccess)
$private = is_dir(dirname(__DIR__, 2) . '/server-private') ? dirname(__DIR__, 2) . '/server-private' : dirname(__DIR__) . '/server-private';
$songs = require $private . '/song-files.php';
if (!isset($songs[$song])) reply(404, ['error' => 'unknown']);
if (!is_file($private . '/songs/' . $songs[$song]['file'])) reply(404, ['error' => 'missing']);

$dir = $private . '/cache/downloads';
if (!is_dir($dir)) @mkdir($dir, 0750, true);

// Per-visitor daily limit (the visitor's address is stored only as a scrambled code)
$visitor = hash('sha256', ($_SERVER['REMOTE_ADDR'] ?? '') . '|gospel-download');
$fp = @fopen($dir . '/limits.json', 'c+');
if ($fp && flock($fp, LOCK_EX)) {
    $limits = json_decode(stream_get_contents($fp), true) ?: [];
    $dayAgo = time() - 86400;
    foreach ($limits as $key => $times) {
        $limits[$key] = array_values(array_filter($times, fn ($t) => $t > $dayAgo));
        if (!$limits[$key]) unset($limits[$key]);
    }
    $tooMany = count($limits[$visitor] ?? []) >= 10;
    if (!$tooMany) $limits[$visitor][] = time();
    ftruncate($fp, 0);
    rewind($fp);
    fwrite($fp, json_encode($limits));
    fflush($fp);
    flock($fp, LOCK_UN);
    fclose($fp);
    if ($tooMany) reply(429, ['error' => 'limit']);
}

// Tidy away expired links now and then
if (random_int(1, 20) === 1) {
    foreach (glob($dir . '/*.token') ?: [] as $old) {
        $data = json_decode((string) @file_get_contents($old), true);
        if (!$data || ($data['expires'] ?? 0) < time()) @unlink($old);
    }
}

$token = bin2hex(random_bytes(24));
file_put_contents($dir . '/' . $token . '.token', json_encode([
    'song' => $song,
    'expires' => time() + 2 * 3600,
    'uses' => 0,
    'maxUses' => 5,
]), LOCK_EX);

reply(200, ['url' => '/api/download.php?t=' . $token]);

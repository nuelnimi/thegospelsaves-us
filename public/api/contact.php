<?php
/*
  Contact page form ("Prayer Requests"): emails each message to the ministry.

  POST /api/contact.php   body: {"name", "email", "subject", "message", "website", "secondsOnPage"}
  reply:                  {"ok": true}  or  {"error": "..."}

  - Who receives it: CONTACT_TO in server-private/config.php (default: the ministry Gmail below).
  - Sent from CONTACT_FROM (should be an address on this domain, e.g. no-reply@thegospelsavesus-nigeria.org,
    so IONOS accepts it). "Reply" in your email app answers the visitor directly.
  - Spam protection: a hidden "website" box that only robots fill in, a minimum time on the page,
    and at most 5 messages per hour from the same visitor.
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
if (!is_array($input)) reply(400, ['error' => 'Bad request']);

// Robots: pretend it worked, send nothing
$trap = trim((string) ($input['website'] ?? ''));
$seconds = (int) ($input['secondsOnPage'] ?? 0);
if ($trap !== '' || $seconds < 3) reply(200, ['ok' => true]);

// One line only (stops anyone sneaking extra email headers in)
$oneLine = function ($value, $max) {
    $value = trim(preg_replace('/[\r\n\t]+/', ' ', (string) $value));
    return mb_substr($value, 0, $max, 'UTF-8');
};
$name = $oneLine($input['name'] ?? '', 100);
$email = $oneLine($input['email'] ?? '', 150);
$subject = $oneLine($input['subject'] ?? '', 150);
$message = mb_substr(trim((string) ($input['message'] ?? '')), 0, 5000, 'UTF-8');

if ($name === '' || $subject === '' || $message === '') reply(400, ['error' => 'Please fill in every field']);
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) reply(400, ['error' => 'Please enter a valid email address']);

// server-private/ sits next to the website folder, or inside it (locked by its own .htaccess)
$private = is_dir(dirname(__DIR__, 2) . '/server-private') ? dirname(__DIR__, 2) . '/server-private' : dirname(__DIR__) . '/server-private';
$config = is_file($private . '/config.php') ? require $private . '/config.php' : [];
$to = $config['CONTACT_TO'] ?? 'thegospelsavesus100@gmail.com';
$from = $config['CONTACT_FROM'] ?? 'no-reply@thegospelsavesus-nigeria.org';

// At most 5 messages per hour from one visitor (their address is stored only as a scrambled code)
$cacheDir = $private . '/cache';
if (!is_dir($cacheDir)) @mkdir($cacheDir, 0750, true);
$visitor = hash('sha256', ($_SERVER['REMOTE_ADDR'] ?? '') . '|gospel-contact');
$fp = @fopen($cacheDir . '/contact-limits.json', 'c+');
if ($fp && flock($fp, LOCK_EX)) {
    $limits = json_decode(stream_get_contents($fp), true) ?: [];
    $hourAgo = time() - 3600;
    foreach ($limits as $key => $times) {
        $limits[$key] = array_values(array_filter($times, fn ($t) => $t > $hourAgo));
        if (!$limits[$key]) unset($limits[$key]);
    }
    $tooMany = count($limits[$visitor] ?? []) >= 5;
    if (!$tooMany) $limits[$visitor][] = time();
    ftruncate($fp, 0);
    rewind($fp);
    fwrite($fp, json_encode($limits));
    fflush($fp);
    flock($fp, LOCK_UN);
    fclose($fp);
    if ($tooMany) reply(429, ['error' => 'Too many messages. Please try again later.']);
}

$encode = fn ($text) => '=?UTF-8?B?' . base64_encode($text) . '?=';
$body = "New message from the website contact form\n\n"
    . "Name:    $name\n"
    . "Email:   $email\n"
    . "Subject: $subject\n\n"
    . "Message:\n$message\n";
$headers = [
    'From: ' . $encode('Gospel Saves Us website') . " <$from>",
    'Reply-To: ' . $encode($name) . " <$email>",
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: 8bit',
];

$sent = mail($to, $encode('Prayer request: ' . $subject), $body, implode("\r\n", $headers), '-f' . $from);
if (!$sent) reply(500, ['error' => 'The message could not be sent']);
reply(200, ['ok' => true]);

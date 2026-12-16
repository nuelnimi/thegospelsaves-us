<?php
/*
  Sends a paid MP3 for a link made by download-link.php:  GET /api/download.php?t=<token>
  The link stops working after 2 hours or 5 downloads.
*/

header('Cache-Control: no-store');
header('X-Robots-Tag: noindex');

function fail($status, $message) {
    http_response_code($status);
    header('Content-Type: text/html; charset=utf-8');
    $safe = htmlspecialchars($message, ENT_QUOTES, 'UTF-8');
    echo "<!DOCTYPE html><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">"
        . "<title>Download</title><body style=\"font-family:sans-serif;max-width:32rem;margin:15vh auto;padding:0 1rem;text-align:center;line-height:1.6\">"
        . "<h1 style=\"font-size:1.5rem\">$safe</h1>"
        . "<p>If you paid and need the MP3, email <a href=\"mailto:thegospelsavesus100@gmail.com\">thegospelsavesus100@gmail.com</a> with your PayPal receipt.</p>"
        . "<p><a href=\"/\">Back to the home page</a></p></body>";
    exit;
}

$token = (string) ($_GET['t'] ?? '');
if (!preg_match('/^[a-f0-9]{48}$/', $token)) fail(404, 'This download link is not valid.');

// server-private/ sits next to the website folder, or inside it (locked by its own .htaccess)
$private = is_dir(dirname(__DIR__, 2) . '/server-private') ? dirname(__DIR__, 2) . '/server-private' : dirname(__DIR__) . '/server-private';
$tokenFile = $private . '/cache/downloads/' . $token . '.token';
$fp = @fopen($tokenFile, 'r+');
if (!$fp) fail(404, 'This download link is not valid or has expired.');

flock($fp, LOCK_EX);
$data = json_decode(stream_get_contents($fp), true);
if (!$data || ($data['expires'] ?? 0) < time()) {
    flock($fp, LOCK_UN);
    fclose($fp);
    @unlink($tokenFile);
    fail(410, 'This download link has expired.');
}
if (($data['uses'] ?? 0) >= ($data['maxUses'] ?? 5)) {
    flock($fp, LOCK_UN);
    fclose($fp);
    fail(410, 'This download link has already been used the maximum number of times.');
}
$data['uses'] = ($data['uses'] ?? 0) + 1;
ftruncate($fp, 0);
rewind($fp);
fwrite($fp, json_encode($data));
fflush($fp);
flock($fp, LOCK_UN);
fclose($fp);

$songs = require $private . '/song-files.php';
$entry = $songs[$data['song'] ?? ''] ?? null;
$path = $entry ? $private . '/songs/' . $entry['file'] : '';
if (!$entry || !is_file($path)) fail(404, 'Sorry, this MP3 is not available right now.');

@set_time_limit(0);
while (ob_get_level() > 0) ob_end_clean();
$name = $entry['name'];
header('Content-Type: audio/mpeg');
header('Content-Length: ' . filesize($path));
header('Content-Disposition: attachment; filename="' . str_replace('"', '', $name) . '"; filename*=UTF-8\'\'' . rawurlencode($name));
header('X-Content-Type-Options: nosniff');
readfile($path);

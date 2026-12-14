<?php
/**
 * Nimmt die Nachricht aus dem Kontaktformular entgegen und leitet sie per Mail weiter.
 * Liegt nach dem Build neben der index.html und läuft auf jedem Webserver mit PHP und mail().
 */

$recipient = 'sahin@varol-dev.com';
$sender = 'noreply@varol-dev.com'; // Absender-Adresse auf deiner eigenen Domain

header('Content-Type: text/plain; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    exit('Method not allowed');
}

$data = json_decode(file_get_contents('php://input'), true);

$name = trim((string) ($data['name'] ?? ''));
$email = trim((string) ($data['email'] ?? ''));
$message = trim((string) ($data['message'] ?? ''));

if (mb_strlen($name) < 2 || mb_strlen($name) > 100
    || !filter_var($email, FILTER_VALIDATE_EMAIL)
    || mb_strlen($message) < 10 || mb_strlen($message) > 5000) {
    http_response_code(400);
    exit('Invalid input');
}

// Zeilenumbrüche aus Header-Werten entfernen (Schutz vor Header-Injection).
$safeName = str_replace(["\r", "\n"], ' ', $name);

$subject = '=?UTF-8?B?' . base64_encode('Neue Nachricht über das Portfolio von ' . $safeName) . '?=';
$body = "Name: {$name}\nE-Mail: {$email}\n\n{$message}\n";
$headers = implode("\r\n", [
    'From: Portfolio <' . $sender . '>',
    'Reply-To: ' . $email,
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=utf-8',
]);

if (!mail($recipient, $subject, $body, $headers)) {
    http_response_code(500);
    exit('Mail could not be sent');
}

echo 'OK';

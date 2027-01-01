<?php
declare(strict_types=1);

$backendFile = dirname(__DIR__) . '/private_backend/send-email.php';

if (!is_file($backendFile)) {
    http_response_code(500);
    header('Content-Type: application/json; charset=UTF-8');

    echo json_encode([
        'success' => false,
        'message' => 'Email service is temporarily unavailable.'
    ]);

    exit;
}

require_once $backendFile;
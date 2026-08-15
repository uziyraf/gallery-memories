<?php
header('Content-Type: application/json; charset=utf-8');
session_start();

require_once __DIR__ . '/../config/database.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Metode tidak diizinkan']);
    exit;
}

$input = json_decode(file_get_contents('php://input'), true);
$username = trim($input['username'] ?? ($_POST['username'] ?? ''));
$password = $input['password'] ?? ($_POST['password'] ?? '');

if ($username === '' || $password === '') {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Username dan password wajib diisi']);
    exit;
}

$pdo   = getConnection();
$stmt  = $pdo->prepare('SELECT id, username, password FROM admins WHERE username = ? LIMIT 1');
$stmt->execute([$username]);
$admin = $stmt->fetch();

$passwordMatch = false;
if ($admin) {
    $stored = $admin['password'];
    if (password_get_info($stored)['algo'] !== null) {
        $passwordMatch = password_verify($password, $stored);
    } else {
        $passwordMatch = hash_equals($stored, $password);
    }
}

if ($admin && $passwordMatch) {
    session_regenerate_id(true);
    $_SESSION['admin_id']      = (int) $admin['id'];
    $_SESSION['admin_username'] = $admin['username'];
    echo json_encode(['success' => true, 'message' => 'Login berhasil']);
} else {
    http_response_code(401);
    echo json_encode(['success' => false, 'message' => 'Username atau password salah']);
}
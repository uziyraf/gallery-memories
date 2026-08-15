<?php
header('Content-Type: application/json; charset=utf-8');
session_start();

require_once __DIR__ . '/../../config/database.php';

if (!isset($_SESSION['admin_id'])) {
    http_response_code(401);
    echo json_encode(['success' => false, 'message' => 'Tidak diakses, silakan login terlebih dahulu']);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Metode tidak diizinkan']);
    exit;
}

$id = filter_input(INPUT_POST, 'id', FILTER_VALIDATE_INT);
if (!$id) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'ID tidak valid']);
    exit;
}

$pdo = getConnection();

$stmt = $pdo->prepare('SELECT gambar FROM memories WHERE id = ?');
$stmt->execute([$id]);
$existing = $stmt->fetch();

if (!$existing) {
    http_response_code(404);
    echo json_encode(['success' => false, 'message' => 'Kegiatan tidak ditemukan']);
    exit;
}

$stmt = $pdo->prepare('DELETE FROM memories WHERE id = ?');
$stmt->execute([$id]);

$file = __DIR__ . '/../../uploads/' . $existing['gambar'];
if (file_exists($file)) {
    unlink($file);
}

echo json_encode(['success' => true, 'message' => 'Kegiatan berhasil dihapus']);
<?php
header('Content-Type: application/json; charset=utf-8');

require_once __DIR__ . '/../../config/database.php';

$id = filter_input(INPUT_GET, 'id', FILTER_VALIDATE_INT);
if (!$id) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'ID tidak valid']);
    exit;
}

$pdo  = getConnection();
$stmt = $pdo->prepare('SELECT id, judul, kategori, deskripsi, gambar, tanggal, lokasi, penyelenggara, created_at FROM memories WHERE id = ?');
$stmt->execute([$id]);
$memory = $stmt->fetch();

if (!$memory) {
    http_response_code(404);
    echo json_encode(['success' => false, 'message' => 'Kegiatan tidak ditemukan']);
    exit;
}

$memory['gambar'] = 'backend/uploads/' . $memory['gambar'];
$memory['tanggal'] = (string) $memory['tanggal'];

echo json_encode(['success' => true, 'data' => $memory]);
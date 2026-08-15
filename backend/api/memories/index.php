<?php
header('Content-Type: application/json; charset=utf-8');

require_once __DIR__ . '/../../config/database.php';

$pdo = getConnection();

$stmt = $pdo->query('SELECT id, judul, kategori, deskripsi, gambar, tanggal, lokasi, penyelenggara, created_at FROM memories ORDER BY tanggal DESC, id DESC');
$memories = $stmt->fetchAll();

foreach ($memories as &$m) {
    $m['gambar'] = 'backend/uploads/' . $m['gambar'];
    $m['tanggal'] = (string) $m['tanggal'];
}
unset($m);

echo json_encode(['success' => true, 'data' => $memories]);
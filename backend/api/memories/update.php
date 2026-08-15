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

$judul     = trim($_POST['judul'] ?? '');
$kategori  = trim($_POST['kategori'] ?? '');
$deskripsi = trim($_POST['deskripsi'] ?? '');
$tanggal   = trim($_POST['tanggal'] ?? date('Y-m-d'));
$lokasi       = trim($_POST['lokasi'] ?? '');
$penyelenggara = trim($_POST['penyelenggara'] ?? '');

if ($judul === '') {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Judul wajib diisi']);
    exit;
}

if ($kategori === '') {
    $kategori = 'Umum';
}

$gambar = $existing['gambar'];
if (!empty($_FILES['gambar']['name'])) {
    $uploadDir = __DIR__ . '/../../uploads/';

    $allowed = ['jpg', 'jpeg', 'png', 'gif', 'webp'];
    $ext     = strtolower(pathinfo($_FILES['gambar']['name'], PATHINFO_EXTENSION));
    if (!in_array($ext, $allowed)) {
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => 'Format gambar tidak didukung']);
        exit;
    }

    $filename = uniqid('mem_', true) . '.' . $ext;
    if (!move_uploaded_file($_FILES['gambar']['tmp_name'], $uploadDir . $filename)) {
        http_response_code(500);
        echo json_encode(['success' => false, 'message' => 'Gagal mengunggah gambar baru']);
        exit;
    }

    $oldFile = $uploadDir . $existing['gambar'];
    if (file_exists($oldFile)) {
        unlink($oldFile);
    }
    $gambar = $filename;
}

$stmt = $pdo->prepare('UPDATE memories SET judul = ?, kategori = ?, deskripsi = ?, gambar = ?, tanggal = ?, lokasi = ?, penyelenggara = ? WHERE id = ?');
$stmt->execute([$judul, $kategori, $deskripsi, $gambar, $tanggal, $lokasi, $penyelenggara, $id]);

echo json_encode(['success' => true, 'message' => 'Kegiatan berhasil diperbarui']);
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

if (!empty($_FILES['gambar']['name'])) {
    $uploadDir = __DIR__ . '/../../uploads/';
    if (!is_dir($uploadDir)) {
        mkdir($uploadDir, 0777, true);
    }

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
        echo json_encode(['success' => false, 'message' => 'Gagal mengunggah gambar']);
        exit;
    }
} else {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Gambar wajib diunggah']);
    exit;
}

$pdo  = getConnection();
$stmt = $pdo->prepare('INSERT INTO memories (judul, kategori, deskripsi, gambar, tanggal, lokasi, penyelenggara) VALUES (?, ?, ?, ?, ?, ?, ?)');
$stmt->execute([$judul, $kategori, $deskripsi, $filename, $tanggal, $lokasi, $penyelenggara]);

echo json_encode(['success' => true, 'message' => 'Kegiatan berhasil ditambahkan', 'id' => (int) $pdo->lastInsertId()]);
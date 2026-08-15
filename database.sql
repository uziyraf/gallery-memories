CREATE DATABASE IF NOT EXISTS gallery_memories CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE USER IF NOT EXISTS 'gallery_memories'@'localhost' IDENTIFIED BY '';
GRANT ALL PRIVILEGES ON gallery_memories.* TO 'gallery_memories'@'localhost';
FLUSH PRIVILEGES;

USE gallery_memories;

CREATE TABLE IF NOT EXISTS admin (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

DROP TABLE IF EXISTS memories;

CREATE TABLE memories (
    id INT AUTO_INCREMENT PRIMARY KEY,
    judul VARCHAR(150) NOT NULL,
    kategori VARCHAR(50) DEFAULT 'Umum',
    deskripsi TEXT,
    gambar VARCHAR(255) NOT NULL,
    tanggal DATE NOT NULL,
    lokasi VARCHAR(150) DEFAULT NULL,
    penyelenggara VARCHAR(150) DEFAULT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Untuk database yang sudah terlanjur dibuat, jalankan perintah berikut sekali:
-- ALTER TABLE memories ADD COLUMN lokasi VARCHAR(150) DEFAULT NULL AFTER tanggal;
-- ALTER TABLE memories ADD COLUMN penyelenggara VARCHAR(150) DEFAULT NULL AFTER lokasi;

INSERT INTO admin (username, password) VALUES
('admin', '$2y$10$63C15Y9ky8yWomLa1HR8E.ipTCr22CvvY84xkVKWMYEUkgTW/gvva')
ON DUPLICATE KEY UPDATE username = VALUES(username);
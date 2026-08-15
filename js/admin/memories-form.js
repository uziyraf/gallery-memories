document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('memoryForm');
    const message = document.getElementById('formMessage');
    const btn = document.getElementById('saveBtn');
    if (!form) return;

    const judul = document.getElementById('judul');
    const kategori = document.getElementById('kategori');
    const tanggal = document.getElementById('tanggal');
    const gambar = document.getElementById('gambar');
    const lokasi = document.getElementById('lokasi');
    const penyelenggara = document.getElementById('penyelenggara');

    form.addEventListener('submit', async (event) => {
        event.preventDefault();

        const errors = [];
        if (!judul.value.trim()) errors.push('Title wajib diisi');
        if (!kategori.value) errors.push('Category wajib dipilih');
        if (!tanggal.value) errors.push('Date wajib diisi');
        if (!gambar.files.length) errors.push('Image wajib dipilih');

        if (gambar.files.length) {
            const allowed = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
            if (!allowed.includes(gambar.files[0].type)) {
                errors.push('Format gambar tidak didukung (JPG, PNG, GIF, WEBP)');
            }
        }

        if (errors.length) {
            showMessage(errors.join('. '), 'error');
            return;
        }

        btn.disabled = true;
        btn.textContent = 'Menyimpan...';

        const formData = new FormData();
        formData.append('judul', judul.value.trim());
        formData.append('kategori', kategori.value);
        formData.append('tanggal', tanggal.value);
        formData.append('deskripsi', document.getElementById('deskripsi').value.trim());
        formData.append('lokasi', lokasi.value.trim());
        formData.append('penyelenggara', penyelenggara.value.trim());
        formData.append('gambar', gambar.files[0]);

        try {
            const response = await fetch('../backend/api/memories/create.php', {
                method: 'POST',
                body: formData
            });
            const result = await response.json();

            if (result.success) {
                showMessage('Kegiatan berhasil disimpan! Mengarahkan kembali...', 'success');
                setTimeout(() => { window.location.href = 'memories.html'; }, 1200);
            } else {
                showMessage(result.message || 'Gagal menyimpan kegiatan', 'error');
                btn.disabled = false;
                btn.textContent = 'Save Memory';
            }
        } catch (error) {
            console.error(error);
            showMessage('Terjadi kesalahan koneksi', 'error');
            btn.disabled = false;
            btn.textContent = 'Save Memory';
        }
    });

    function showMessage(text, type) {
        message.textContent = text;
        message.className = 'form-message ' + type;
        message.hidden = false;
    }
});
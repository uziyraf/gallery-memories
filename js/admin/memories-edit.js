document.addEventListener('DOMContentLoaded', async () => {
    const form = document.getElementById('memoryForm');
    const message = document.getElementById('formMessage');
    const btn = document.getElementById('saveBtn');
    if (!form) return;

    const judul = document.getElementById('judul');
    const kategori = document.getElementById('kategori');
    const tanggal = document.getElementById('tanggal');
    const deskripsi = document.getElementById('deskripsi');
    const gambar = document.getElementById('gambar');
    const currentImage = document.getElementById('currentImage');
    const lokasi = document.getElementById('lokasi');
    const penyelenggara = document.getElementById('penyelenggara');

    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');

    if (!id) {
        showMessage('ID kegiatan tidak ditemukan', 'error');
        return;
    }

    document.getElementById('memoryId').value = id;

    try {
        const response = await fetch('../backend/api/memories/detail.php?id=' + encodeURIComponent(id));
        if (!response.ok) throw new Error('HTTP ' + response.status);
        const result = await response.json();
        if (!result.success) {
            showMessage(result.message || 'Kegiatan tidak ditemukan', 'error');
            return;
        }

        const memory = result.data;
        judul.value = memory.judul;
        kategori.value = memory.kategori || '';
        tanggal.value = memory.tanggal;
        deskripsi.value = memory.deskripsi || '';
        lokasi.value = memory.lokasi || '';
        penyelenggara.value = memory.penyelenggara || '';

        currentImage.src = '../' + memory.gambar;
        currentImage.hidden = false;
    } catch (error) {
        console.error(error);
        showMessage('Gagal memuat data kegiatan', 'error');
    }

    form.addEventListener('submit', async (event) => {
        event.preventDefault();

        const errors = [];
        if (!judul.value.trim()) errors.push('Title wajib diisi');
        if (!kategori.value) errors.push('Category wajib dipilih');
        if (!tanggal.value) errors.push('Date wajib diisi');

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
        formData.append('id', id);
        formData.append('judul', judul.value.trim());
        formData.append('kategori', kategori.value);
        formData.append('tanggal', tanggal.value);
        formData.append('deskripsi', deskripsi.value.trim());
        formData.append('lokasi', lokasi.value.trim());
        formData.append('penyelenggara', penyelenggara.value.trim());
        if (gambar.files.length) {
            formData.append('gambar', gambar.files[0]);
        }

        try {
            const response = await fetch('../backend/api/memories/update.php', {
                method: 'POST',
                body: formData
            });
            const result = await response.json();

            if (result.success) {
                showMessage('Kegiatan berhasil diperbarui! Mengarahkan kembali...', 'success');
                setTimeout(() => { window.location.href = 'memories.html'; }, 1200);
            } else {
                showMessage(result.message || 'Gagal memperbarui kegiatan', 'error');
                btn.disabled = false;
                btn.textContent = 'Update Memory';
            }
        } catch (error) {
            console.error(error);
            showMessage('Terjadi kesalahan koneksi', 'error');
            btn.disabled = false;
            btn.textContent = 'Update Memory';
        }
    });

    function showMessage(text, type) {
        message.textContent = text;
        message.className = 'form-message ' + type;
        message.hidden = false;
    }
});
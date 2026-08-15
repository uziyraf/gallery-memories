document.addEventListener('DOMContentLoaded', async () => {
    const wrapper = document.getElementById('detailWrapper');
    if (!wrapper) return;

    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');

    if (!id) {
        renderError('ID memory tidak ditemukan');
        return;
    }

    try {
        const response = await fetch('backend/api/memories/detail.php?id=' + encodeURIComponent(id));
        if (!response.ok) throw new Error('HTTP ' + response.status);
        const result = await response.json();

        if (!result.success) {
            renderError(result.message || 'Kegiatan tidak ditemukan');
            return;
        }

        const memory = result.data;
        renderDetail(memory);
    } catch (error) {
        console.error(error);
        renderError('Terjadi kesalahan saat memuat detail');
    }

    function renderDetail(memory) {
        wrapper.innerHTML = `
            <a href="gallery.html" class="detail-back">← Kembali ke Kegiatan</a>
            <div class="detail-card">
                <div class="detail-image">
                    <img src="${memory.gambar}" alt="${memory.judul}">
                </div>
                <div class="detail-content">
                    <span class="memory-card-category">${memory.kategori}</span>
                    <h1 class="detail-title">${memory.judul}</h1>
                    <p class="detail-date">📅 ${memory.tanggal}</p>
                    ${memory.lokasi ? `<p class="detail-location">📍 ${memory.lokasi}</p>` : ''}
                    ${memory.penyelenggara ? `<p class="detail-organizer">🏛️ Diselenggarakan oleh: ${memory.penyelenggara}</p>` : ''}
                    <p class="detail-description">${memory.deskripsi || 'Tidak ada deskripsi untuk kegiatan ini.'}</p>
                </div>
            </div>
        `;
    }

    function renderError(message) {
        wrapper.innerHTML = `
            <div class="empty-state">
                <h3>Kegiatan tidak ditemukan</h3>
                <p>${message}</p>
                <a href="gallery.html" class="btn btn-primary">Kembali ke Kegiatan</a>
            </div>
        `;
    }
});
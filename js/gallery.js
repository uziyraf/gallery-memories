document.addEventListener('DOMContentLoaded', async function () {
    const grid = document.getElementById('memoryGrid');
    const searchInput = document.getElementById('searchInput');
    if (!grid) return;

    let memories = [];

    async function loadMemories() {
        try {
            const response = await fetch('backend/api/memories/index.php');
            if (!response.ok) throw new Error('HTTP ' + response.status);
            const result = await response.json();

            if (!result.success) throw new Error(result.message || 'Gagal memuat gallery');

            memories = result.data;
            renderMemories();
        } catch (error) {
            console.error(error);
            grid.innerHTML = '<div class="empty-state"><h3>Gagal memuat gallery</h3><p>' + error.message + '</p></div>';
        }
    }

    function renderMemories(list) {
        const data = list || memories;

        if (data.length === 0) {
            const hasSearch = searchInput && searchInput.value.trim() !== '';
            const message = hasSearch
                ? 'Tidak ada hasil untuk pencarianmu.'
                : 'Belum ada galeri. Foto kenangan belum ditambahkan. Silakan kembali lagi nanti.';
            grid.innerHTML = '<div class="empty-state"><h3>' + (hasSearch ? 'Hasil tidak ditemukan' : 'Belum ada galeri') + '</h3><p>' + message + '</p></div>';
            return;
        }

        grid.innerHTML = data.map(memory => `
            <div class="memory-card">
                <a href="detail.html?id=${encodeURIComponent(memory.id)}" class="memory-card-image">
                    <img src="${memory.gambar}" alt="${memory.judul}" loading="lazy">
                </a>
                <div class="memory-card-body">
                    <span class="memory-card-category">${memory.kategori}</span>
                    <h3 class="memory-card-title">${memory.judul}</h3>
                </div>
            </div>
        `).join('');
    }

    function filterMemories() {
        const query = (searchInput ? searchInput.value : '').trim().toLowerCase();
        if (!query) {
            renderMemories(memories);
            return;
        }

        const filtered = memories.filter(memory =>
            (memory.judul || '').toLowerCase().includes(query) ||
            (memory.kategori || '').toLowerCase().includes(query) ||
            (memory.tanggal || '').toLowerCase().includes(query)
        );
        renderMemories(filtered);
    }

    if (searchInput) {
        searchInput.addEventListener('input', filterMemories);
    }

    await loadMemories();
});
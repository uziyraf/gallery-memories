document.addEventListener('DOMContentLoaded', async () => {
    const greeting = document.getElementById('greeting');
    if (greeting) {
        const hour = new Date().getHours();
        const part = hour < 12 ? 'Selamat Pagi' : hour < 18 ? 'Selamat Siang' : 'Selamat Malam';
        greeting.textContent = part + ', Admin!';
    }

    const statGrid = document.getElementById('statGrid');
    const recentGrid = document.getElementById('recentGrid');
    if (!statGrid) return;

    try {
        const response = await fetch('../backend/api/memories/index.php');
        if (!response.ok) throw new Error('HTTP ' + response.status);
        const result = await response.json();
        if (!result.success) throw new Error(result.message || 'Gagal memuat data');

        const memories = result.data;
        const total = memories.length;

        const categories = {};
        memories.forEach(m => {
            const key = (m.kategori || 'Umum').trim() || 'Umum';
            categories[key] = (categories[key] || 0) + 1;
        });
        const topCategory = Object.keys(categories).sort((a, b) => categories[b] - categories[a])[0] || '-';

        const statCards = [
            { label: 'Total Kegiatan', value: total, icon: '🖼️' },
            { label: 'Kategori', value: Object.keys(categories).length, icon: '🗂️' },
            { label: 'Terbanyak', value: topCategory, icon: '🏷️' }
        ];

        statGrid.innerHTML = statCards.map(card => `
            <div class="stat-card">
                <div class="stat-icon">${card.icon}</div>
                <div class="stat-info">
                    <span class="stat-value">${card.value}</span>
                    <span class="stat-label">${card.label}</span>
                </div>
            </div>
        `).join('');

        const recent = memories.slice(0, 3);
        if (recent.length === 0) {
            recentGrid.innerHTML = '<div class="empty-state admin-empty"><h3>Belum ada kegiatan</h3><p>Tambahkan kegiatan pertama kamu.</p><a href="add-memory.html" class="btn btn-primary">Tambah Kegiatan</a></div>';
        } else {
            recentGrid.innerHTML = recent.map(memory => `
                <div class="memory-card">
                    <a href="../detail.html?id=${encodeURIComponent(memory.id)}" class="memory-card-image">
                        <img src="../${memory.gambar}" alt="${memory.judul}" loading="lazy">
                    </a>
                    <div class="memory-card-body">
                        <span class="memory-card-category">${memory.kategori}</span>
                        <h3 class="memory-card-title">${memory.judul}</h3>
                        ${memory.penyelenggara ? `<span class="memory-card-organizer">🏛️ ${memory.penyelenggara}</span>` : ''}
                        <span class="memory-card-date">📅 ${memory.tanggal}</span>
                    </div>
                </div>
            `).join('');
        }
    } catch (error) {
        console.error(error);
        statGrid.innerHTML = '<div class="empty-state"><h3>Gagal memuat data</h3><p>' + error.message + '</p></div>';
    }
});
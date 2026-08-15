document.addEventListener('DOMContentLoaded', async () => {
    const tbody = document.getElementById('memoryTableBody');
    const message = document.getElementById('tableMessage');
    if (!tbody) return;

    async function loadMemories() {
        try {
            const response = await fetch('../backend/api/memories/index.php');
            if (!response.ok) throw new Error('HTTP ' + response.status);
            const result = await response.json();
            if (!result.success) throw new Error(result.message || 'Gagal memuat data');

            if (result.data.length === 0) {
                tbody.innerHTML = '<tr><td colspan="5" class="table-empty"><div class="empty-state"><h3>Belum ada data</h3><p>Belum ada kegiatan untuk ditampilkan.</p><a href="add-memory.html" class="btn btn-primary">+ Add Kegiatan</a></div></td></tr>';
                return;
            }

            tbody.innerHTML = result.data.map((memory, index) => `
                <tr>
                    <td>${index + 1}</td>
                    <td>
                        <a href="../detail.html?id=${encodeURIComponent(memory.id)}" class="table-thumb-link">
                            <img src="../${memory.gambar}" alt="${memory.judul}" class="table-thumb" loading="lazy">
                        </a>
                    </td>
                    <td><strong>${memory.judul}</strong></td>
                    <td><span class="badge">${memory.kategori}</span></td>
                    <td class="table-actions">
                        <a href="edit-memory.html?id=${encodeURIComponent(memory.id)}" class="btn btn-secondary btn-sm">Edit</a>
                        <button class="btn btn-danger btn-sm" data-delete="${memory.id}" data-judul="${memory.judul}">Delete</button>
                    </td>
                </tr>
            `).join('');
        } catch (error) {
            console.error(error);
            tbody.innerHTML = '<tr><td colspan="5" class="table-empty">' + error.message + '</td></tr>';
        }
    }

    tbody.addEventListener('click', async (event) => {
        const btn = event.target.closest('[data-delete]');
        if (!btn) return;

        const id = btn.dataset.delete;
        const judul = btn.dataset.judul;

        if (!confirm('Yakin ingin menghapus kegiatan "' + judul + '"?')) return;

        const body = new URLSearchParams({ id });
        try {
            const response = await fetch('../backend/api/memories/delete.php', {
                method: 'POST',
                headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                body: body.toString()
            });
            const result = await response.json();

            if (result.success) {
                showMessage(result.message, 'success');
                await loadMemories();
            } else {
                showMessage(result.message || 'Gagal menghapus', 'error');
            }        } catch (error) {
            console.error(error);
            showMessage('Terjadi kesalahan koneksi', 'error');
        }
    });

    function showMessage(text, type) {
        message.textContent = text;
        message.className = 'form-message ' + type;
        message.hidden = false;
        setTimeout(() => { message.hidden = true; }, 3000);
    }

    await loadMemories();
});
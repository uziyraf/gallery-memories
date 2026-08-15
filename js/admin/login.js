document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('loginForm');
    const message = document.getElementById('loginMessage');
    const btn = document.getElementById('loginBtn');
    if (!form) return;

    form.addEventListener('submit', async (event) => {
        event.preventDefault();

        const username = document.getElementById('username').value.trim();
        const password = document.getElementById('password').value;

        if (!username || !password) {
            showMessage('Username dan password wajib diisi', 'error');
            return;
        }

        btn.disabled = true;
        btn.textContent = 'Login...';

        try {
            const response = await fetch('../backend/api/login.php', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, password })
            });
            const result = await response.json();

            if (result.success) {
                showMessage('Login berhasil, mengarahkan...', 'success');
                window.location.href = 'dashboard.html';
            } else {
                showMessage(result.message || 'Username atau password salah', 'error');
                btn.disabled = false;
                btn.textContent = 'Login';
            }
        } catch (error) {
            console.error(error);
            showMessage('Terjadi kesalahan koneksi', 'error');
            btn.disabled = false;
            btn.textContent = 'Login';
        }
    });

    function showMessage(text, type) {
        message.textContent = text;
        message.className = 'form-message ' + type;
        message.hidden = false;
    }
});
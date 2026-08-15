// Reusable component loader
// Menghindari penulisan navbar & footer berulang di setiap halaman

const BASE = window.location.pathname.includes('/admin/') ? '../' : '';

async function loadComponent(url, elementId) {
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error('Gagal memuat ' + url + ' (' + response.status + ')');
        }
        const html = await response.text();
        const target = document.getElementById(elementId);
        if (target) {
            target.innerHTML = html;
        }
    } catch (error) {
        console.error('loadComponent error:', error.message);
    }
}

async function initComponents() {
    if (document.getElementById('navbar')) {
        await loadComponent(BASE + 'components/navbar.html', 'navbar');
    }
    if (document.getElementById('footer')) {
        await loadComponent(BASE + 'components/footer.html', 'footer');
    }
    if (document.getElementById('adminSidebar')) {
        await loadComponent(BASE + 'components/admin-sidebar.html', 'adminSidebar');
    }
    initNavbarToggle();
    initAdminSidebar();
}

function initNavbarToggle() {
    const toggle = document.querySelector('.navbar-toggle');
    const menu = document.getElementById('navbarMenu');
    if (toggle && menu) {
        toggle.addEventListener('click', () => {
            const expanded = toggle.getAttribute('aria-expanded') === 'true';
            toggle.setAttribute('aria-expanded', String(!expanded));
            menu.classList.toggle('open');
        });
    }
}

function initAdminSidebar() {
    const logoutLink = document.getElementById('logoutLink');
    if (!logoutLink) return;

    const page = document.body.dataset.page;
    const links = document.querySelectorAll('.admin-nav-link[data-page]');
    links.forEach(link => {
        if (link.dataset.page === page) {
            link.classList.add('active');
        }
    });

    logoutLink.addEventListener('click', async (event) => {
        event.preventDefault();
        try {
            const response = await fetch(BASE + 'backend/api/logout.php', { method: 'POST' });
            if (!response.ok) throw new Error('HTTP ' + response.status);
            window.location.href = 'login.html';
        } catch (error) {
            console.error('Logout error:', error.message);
            window.location.href = 'login.html';
        }
    });
}

document.addEventListener('DOMContentLoaded', () => {
    initComponents();
});
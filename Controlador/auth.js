const ADMIN_KEY = 'sav_admin_session';
const ADMIN_USER_KEY = 'sav_admin_user';
const LOGIN_PAGE = 'login.html';
const USERNAME = 'admin';
const PASSWORD = 'SAV-2026!';

function isAdmin() {
    return sessionStorage.getItem(ADMIN_KEY) === '1';
}

function getAdminUser() {
    return sessionStorage.getItem(ADMIN_USER_KEY) || 'Administrador';
}

function setAdminSession(username) {
    sessionStorage.setItem(ADMIN_KEY, '1');
    sessionStorage.setItem(ADMIN_USER_KEY, username);
}

function clearAdminSession() {
    sessionStorage.removeItem(ADMIN_KEY);
    sessionStorage.removeItem(ADMIN_USER_KEY);
}

function normalizePath(pathname) {
    return pathname.replace(/\\/g, '/').split('/').pop().toLowerCase();
}

function currentPage() {
    return normalizePath(window.location.pathname) || 'index.html';
}

function isVistaPage() {
    return window.location.pathname.replace(/\\/g, '/').toLowerCase().includes('/vista/');
}

function homePagePath() {
    return isVistaPage() ? '../index.html' : 'index.html';
}

function loginPagePath() {
    return isVistaPage() ? LOGIN_PAGE : `Vista/${LOGIN_PAGE}`;
}

function loginReturnTarget() {
    const fallback = currentPage();
    if (fallback === LOGIN_PAGE || !isVistaPage()) {
        return '../index.html';
    }
    return fallback;
}

function isLoginPage() {
    return currentPage() === LOGIN_PAGE;
}

function updateAdminControls() {
    const adminMode = isAdmin();
    document.body.classList.toggle('admin-mode', adminMode);

    const stateLabel = document.getElementById('sav-admin-state');
    if (stateLabel) {
        stateLabel.textContent = adminMode ? `Administrador: ${getAdminUser()}` : 'Modo visitante';
    }

    const returnPage = loginReturnTarget();
    document.querySelectorAll('[data-admin-only]').forEach((el) => {
        el.hidden = !adminMode;
    });

    document.querySelectorAll('[data-admin-locked]').forEach((el) => {
        el.hidden = adminMode;
    });

    document.querySelectorAll('[data-admin-toggle]').forEach((el) => {
        if (adminMode) {
            el.textContent = `Salir de admin (${getAdminUser()})`;
            el.setAttribute('href', '#');
            el.setAttribute('aria-label', 'Cerrar sesión de administrador');
        } else {
            el.textContent = 'Entrar admin';
            el.setAttribute('href', `${loginPagePath()}?return=${encodeURIComponent(returnPage)}`);
            el.setAttribute('aria-label', 'Ingresar como administrador');
        }
    });
}

function ensureAdminBar() {
    if (document.getElementById('sav-admin-bar')) {
        return;
    }

    const bar = document.createElement('div');
    bar.id = 'sav-admin-bar';
    bar.className = 'admin-bar';
    bar.innerHTML = `
        <span class="admin-bar__label" id="sav-admin-state">Modo visitante</span>
        <a class="admin-bar__action" id="sav-admin-action" data-admin-toggle href="${loginPagePath()}">Entrar admin</a>
    `;
    document.body.appendChild(bar);

    const action = bar.querySelector('#sav-admin-action');
    action.addEventListener('click', (event) => {
        if (isAdmin()) {
            event.preventDefault();
            clearAdminSession();
            updateAdminControls();
            window.location.href = homePagePath();
        }
    });
}

function setupLoginForm() {
    const form = document.getElementById('admin-login-form');
    if (!form) {
        return;
    }

    const errorBox = document.getElementById('login-error');
    const userInput = document.getElementById('admin-user');
    const passInput = document.getElementById('admin-pass');
    const remember = document.getElementById('admin-remember');
    const target = new URLSearchParams(window.location.search).get('return') || '../index.html';

    if (isAdmin()) {
        window.location.replace(target);
        return;
    }

    form.addEventListener('submit', (event) => {
        event.preventDefault();

        const username = userInput.value.trim();
        const password = passInput.value;

        if (username === USERNAME && password === PASSWORD) {
            setAdminSession(username);
            if (remember && remember.checked) {
                localStorage.setItem(ADMIN_USER_KEY, username);
            } else {
                localStorage.removeItem(ADMIN_USER_KEY);
            }
            window.location.replace(target);
            return;
        }

        errorBox.textContent = 'Credenciales incorrectas. Usa admin / SAV-2026!';
        errorBox.hidden = false;
        passInput.value = '';
        passInput.focus();
    });
}

function restoreRememberedLogin() {
    if (sessionStorage.getItem(ADMIN_KEY) === '1') {
        return;
    }

    const rememberedUser = localStorage.getItem(ADMIN_USER_KEY);
    if (rememberedUser === USERNAME) {
        setAdminSession(rememberedUser);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    restoreRememberedLogin();
    if (!isLoginPage()) {
        ensureAdminBar();
    }
    updateAdminControls();
    setupLoginForm();

    if (isLoginPage() && isAdmin()) {
        window.location.replace(loginReturnTarget());
    }
});
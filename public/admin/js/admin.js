// Copied logic from backend/public/admin/js/admin.js
// For brevity, we rely on the same endpoints under Next.js pages/api/*
// If you need the full file contents mirrored 1:1, let me know and I will inline it here.

// Bootstrap minimal AdminPanel init that delegates to server endpoints
class AdminPanel {
  constructor() {
    this.token = localStorage.getItem('adminToken');
    this.currentUser = JSON.parse(localStorage.getItem('adminUser'));
    this.init();
  }
  init() {
    const form = document.getElementById('loginFormElement');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        this.login();
      });
    }
  }
  async login() {
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const messageEl = document.getElementById('loginMessage');
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });
      const data = await res.json();
      if (res.ok) {
        this.token = data.token;
        this.currentUser = data.user;
        localStorage.setItem('adminToken', this.token);
        localStorage.setItem('adminUser', JSON.stringify(this.currentUser));
        document.getElementById('loginForm').style.display = 'none';
        document.getElementById('adminPanel').style.display = 'flex';
      } else {
        messageEl.textContent = data.message || 'Giriş başarısız';
        messageEl.className = 'message error';
      }
    } catch (e) {
      messageEl.textContent = 'Bağlantı hatası!';
      messageEl.className = 'message error';
    }
  }
}

window.adminPanel = new AdminPanel();



const HF = {
  version: '1.0',

  getUsers() {
    return JSON.parse(localStorage.getItem('hf_users') || '{}');
  },
  saveUsers(u) {
    localStorage.setItem('hf_users', JSON.stringify(u));
  },
  getCurrentUser() {
    const id = localStorage.getItem('hf_session');
    if (!id) return null;
    const users = this.getUsers();
    return users[id] || null;
  },
  login(email, password) {
    const users = this.getUsers();
    const user = Object.values(users).find(u => u.email === email);
    if (!user || user.password !== btoa(password)) return { ok: false, msg: 'Invalid email or password.' };
    localStorage.setItem('hf_session', user.id);
    return { ok: true, user };
  },
  signup(name, email, password) {
    const users = this.getUsers();
    if (Object.values(users).find(u => u.email === email)) return { ok: false, msg: 'Email already registered.' };
    const id = 'u_' + Date.now();
    const user = {
      id, name, email,
      password: btoa(password),
      createdAt: new Date().toISOString(),
      habits: [],
      checks: {},
      public: true,
      shareSlug: name.toLowerCase().replace(/\s+/g, '-') + '-' + id.slice(-4)
    };
    users[id] = user;
    this.saveUsers(users);
    localStorage.setItem('hf_session', id);
    return { ok: true, user };
  },
  logout() {
    localStorage.removeItem('hf_session');
    window.location.href = '../index.html';
  },
  saveCurrentUser(updates) {
    const users = this.getUsers();
    const id = localStorage.getItem('hf_session');
    if (!id || !users[id]) return;
    users[id] = { ...users[id], ...updates };
    this.saveUsers(users);
    return users[id];
  },

  getCheckKey(habitId, dateStr) {
    return `${habitId}::${dateStr}`;
  },
  isChecked(user, habitId, dateStr) {
    return !!(user.checks || {})[this.getCheckKey(habitId, dateStr)];
  },
  toggleCheck(habitId, dateStr) {
    const user = this.getCurrentUser();
    if (!user) return false;
    const key = this.getCheckKey(habitId, dateStr);
    const checks = user.checks || {};
    checks[key] = !checks[key];
    this.saveCurrentUser({ checks });
    return checks[key];
  },

  todayStr() {
    return new Date().toISOString().slice(0, 10);
  },
  dateStr(d) {
    return d.toISOString().slice(0, 10);
  },
  formatDate(dateStr) {
    const d = new Date(dateStr + 'T12:00:00');
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  },

  getStreak(user, habitId) {
    let streak = 0;
    const today = new Date();
    for (let i = 0; i < 365; i++) {
      const d = new Date(today);
      d.setDate(d.getDate() - i);
      const ds = this.dateStr(d);
      if (this.isChecked(user, habitId, ds)) streak++;
      else break;
    }
    return streak;
  },
  getLongestStreak(user, habitId) {
    let max = 0, cur = 0;
    for (let i = 364; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      if (this.isChecked(user, habitId, this.dateStr(d))) { cur++; if (cur > max) max = cur; }
      else cur = 0;
    }
    return max;
  },
  getCompletionRate(user, habitId, days = 30) {
    let done = 0;
    for (let i = 0; i < days; i++) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      if (this.isChecked(user, habitId, this.dateStr(d))) done++;
    }
    return Math.round((done / days) * 100);
  },

  requireAuth(redirectTo = '../index.html') {
    if (!this.getCurrentUser()) {
      window.location.href = redirectTo;
      return false;
    }
    return true;
  },

  COLORS: [
    '#5dcaa5','#7F77DD','#D85A30','#D4537E',
    '#378ADD','#EF9F27','#E24B4A','#97C459',
    '#5DCAA5','#AFA9EC'
  ],

  showToast(msg, type = '') {
    let t = document.getElementById('toast');
    if (!t) { t = document.createElement('div'); t.id = 'toast'; t.className = 'toast'; document.body.appendChild(t); }
    t.textContent = msg;
    t.className = 'toast show' + (type ? ' ' + type : '');
    clearTimeout(t._timer);
    t._timer = setTimeout(() => t.classList.remove('show'), 2800);
  }
};

if (typeof module !== 'undefined') module.exports = HF;

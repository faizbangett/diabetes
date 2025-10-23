export function getUsers() {
  const raw = localStorage.getItem('users');
  return raw ? JSON.parse(raw) : [];
}

export function saveUsers(users) {
  localStorage.setItem('users', JSON.stringify(users));
}

export function registerUser({ fullName, email, username, password }) {
  const users = getUsers();
  if (users.find(u => u.email === email || u.username === username)) {
    return { ok: false, error: 'Email atau username sudah terdaftar' };
  }
  users.push({ id: Date.now(), fullName, email, username, password });
  saveUsers(users);
  return { ok: true };
}

export function login({ identifier, password }) {
  const users = getUsers();
  const user = users.find(u => (u.email === identifier || u.username === identifier) && u.password === password);
  if (!user) return { ok: false, error: 'Username atau password salah' };
  localStorage.setItem('currentUser', JSON.stringify({ id: user.id, fullName: user.fullName, email: user.email, username: user.username }));
  return { ok: true };
}

export function getCurrentUser() {
  const raw = localStorage.getItem('currentUser');
  return raw ? JSON.parse(raw) : null;
}

export function logout() {
  localStorage.removeItem('currentUser');
}


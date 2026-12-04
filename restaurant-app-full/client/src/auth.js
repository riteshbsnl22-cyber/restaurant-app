// Keeps the signed-in user in the browser (localStorage)
const KEY = "fareFairUser";

export function getUser() {
  try { return JSON.parse(localStorage.getItem(KEY)); } catch { return null; }
}
export function saveUser(user) {
  try { localStorage.setItem(KEY, JSON.stringify(user)); } catch { /* storage unavailable */ }
}
export function clearUser() {
  try { localStorage.removeItem(KEY); } catch { /* storage unavailable */ }
}

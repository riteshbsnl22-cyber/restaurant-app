const API = "http://localhost:5000/api";

export async function getMenu() {
  const res = await fetch(`${API}/menu`);
  if (!res.ok) throw new Error("Failed to load menu");
  return res.json();
}

export async function placeOrder(order) {
  const res = await fetch(`${API}/orders`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(order),
  });
  if (!res.ok) throw new Error("Failed to place order");
  return res.json();
}

async function postAuth(path, body) {
  const res = await fetch(`${API}/auth/${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || "Request failed");
  return data; // { token, user }
}

export const registerUser = (details) => postAuth("register", details);
export const loginUser = (details) => postAuth("login", details);

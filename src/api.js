const BASE_URL = "http://localhost:80"; // your http://ip:port

export async function login(username, password) {
  const res = await fetch(`${BASE_URL}/auth`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });
  const body = await res.json().catch(() => null);
  if (!res.ok) {
    throw new Error(body?.message || "Login failed");
  }
  return body.data; // change "data" if your field has another name
}

export async function translate(text, token) {
  const res = await fetch(
    `${BASE_URL}/translations?tr=${encodeURIComponent(text)}`,
    { headers: { Authorization: `Bearer ${token}` } }
  );
  if (res.status === 401) throw new Error("UNAUTHORIZED");
  const body = await res.json().catch(() => null);
  if (!res.ok) {
    throw new Error(body?.message || "Translation failed");
  }
  return body.data;
}
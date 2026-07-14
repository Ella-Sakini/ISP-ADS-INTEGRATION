const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "https://api.wifiportal.zuree-kenya.com";

async function request(path, { method = "GET", body } = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    method,
    headers: { "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
  });

  const text = await res.text();
  const data = safeJson(text);

  if (!res.ok) {
    const message = (data && data.message) || text || `Request failed (${res.status})`;
    throw new Error(message);
  }

  return data;
}

function safeJson(text) {
  if (!text) return null;
  try {
    return JSON.parse(text);
  } catch {
    return text; // a couple of endpoints return a plain string
  }
}

export const apiClient = {
  get: (path) => request(path),
  post: (path, body) => request(path, { method: "POST", body }),
};

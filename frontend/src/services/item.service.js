const API_URL = import.meta.env.VITE_API_HOSTNAME
  ? `https://${import.meta.env.VITE_API_HOSTNAME}/api`
  : import.meta.env.VITE_API_URL || "/api";

async function request(path, options) {
  const response = await fetch(`${API_URL}${path}`, {
    headers: { "Content-Type": "application/json", ...options?.headers },
    ...options
  });
  const body = await response.json().catch(() => null);
  if (!response.ok) {
    throw new Error(body?.message || `Request failed (${response.status})`);
  }
  return body;
}

async function waitForApi() {
  for (let attempt = 0; attempt < 5; attempt += 1) {
    try {
      const response = await fetch(`${API_URL}/health`);
      if (response.ok) return;
    } catch {
      // The API may be waking from a Render cold start.
    }
    await new Promise((resolve) => setTimeout(resolve, 3000));
  }
  throw new Error("The reporting service is starting or unavailable. Please try again.");
}

export function getItems() {
  return request("/items");
}

export function getItem(id) {
  return request(`/items/${encodeURIComponent(id)}`);
}

export function createItem(item) {
  return waitForApi().then(() =>
    request("/items", { method: "POST", body: JSON.stringify(item) })
  );
}

export function updateItem(id, updates) {
  return request(`/items/${encodeURIComponent(id)}`, {
    method: "PUT",
    body: JSON.stringify(updates)
  });
}

export function deleteItem(id) {
  return request(`/items/${encodeURIComponent(id)}`, { method: "DELETE" });
}

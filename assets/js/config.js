const TITIK_RASA_CONFIG = {
  API_URL: "https://script.google.com/macros/s/AKfycbwfksWeXD2oGNBmA2wGHU3J5T48ZF3WVLs1vPk-xY7wNwi9xgcEkuluJk6ISDCKUL0f-g/exec",
  AUTH_STORAGE_KEY: "titikrasa_admin_pw"
};

async function fetchLiveProducts() {
  const res = await fetch(TITIK_RASA_CONFIG.API_URL, { cache: "no-store" });
  if (!res.ok) throw new Error("Gagal mengambil data produk");
  return res.json();
}

async function postAdminPayload(payload) {
  const res = await fetch(TITIK_RASA_CONFIG.API_URL, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify(payload)
  });
  if (!res.ok) throw new Error("Gagal menghubungi server Apps Script");
  return res.json();
}

function withCacheBuster(url, token) {
  if (!url) return "";
  if (url.startsWith("blob:") || url.startsWith("data:")) return url;
  const v = token || Date.now().toString().slice(-6);
  return `${url}${url.includes("?") ? "&" : "?"}v=${encodeURIComponent(v)}`;
}

function getSavedAdminPassword() {
  return sessionStorage.getItem(TITIK_RASA_CONFIG.AUTH_STORAGE_KEY) || "";
}

function saveAdminPassword(password) {
  sessionStorage.setItem(TITIK_RASA_CONFIG.AUTH_STORAGE_KEY, password);
}

function clearAdminPassword() {
  sessionStorage.removeItem(TITIK_RASA_CONFIG.AUTH_STORAGE_KEY);
}

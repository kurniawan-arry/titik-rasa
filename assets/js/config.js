const TITIK_RASA_CONFIG = {
  API_URL: "https://script.google.com/macros/s/AKfycbzcrt3Jd95CzCOkD7RKnRYt0loaqZ4cWuYANaKTlJ7fYFXhgJOVh1S3xVQ2LJ859eAeBg/exec",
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

function getSavedAdminPassword() {
  return sessionStorage.getItem(TITIK_RASA_CONFIG.AUTH_STORAGE_KEY) || "";
}

function saveAdminPassword(password) {
  sessionStorage.setItem(TITIK_RASA_CONFIG.AUTH_STORAGE_KEY, password);
}

function clearAdminPassword() {
  sessionStorage.removeItem(TITIK_RASA_CONFIG.AUTH_STORAGE_KEY);
}

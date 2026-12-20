const TITIK_RASA_CONFIG = {
  API_URL: "https://script.google.com/macros/s/AKfycbwi0u3QnqlNXc1E7KXfSvBPJALeXVX_JL1dI17bk5g_pjlpU0T8BpbXcUEBvCT9B5Wsrw/exec"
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
  return res.json();
}

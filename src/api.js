const BASE = import.meta.env.VITE_BA8E_URL;

async function httpJson(url, options) {
    const res = await fetch(url, options);
    const text = await res.text();
    let data;
    try { data = text ? JSON.parse(text) : null; } catch { data = text; }

    if (!res.ok) {
        const msg = (data && data.message) ? data.message : `HTTP ${res.status}`;
        throw new Error(msg);
    }
    return data;
}

// Step 2: candidata por email (GET)
export function getCandidateByEmail(email) {
    // OJO: el endpoint exacto lo copiás de la consigna.
    // Acá te dejo la forma típica:
    const url = `${BASE}/api/candidate/get?email=${encodeURIComponent(email)}`;
    return httpJson(url);
}

// Step 3: lista de posiciones (GET)
export function getJobs() {
    const url = `${BASE}/api/jobs/get`;
    return httpJson(url);
}

// Step 5: aplicar (POST)
export function applyToJob(payload) {
    const url = `${BASE}/api/candidate/apply`;
    return httpJson(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
    });
}

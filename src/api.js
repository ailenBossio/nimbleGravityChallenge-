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


export function getCandidateByEmail(email) {

    const url = `${BASE}/api/candidate/get-by-email?email=${encodeURIComponent(email)}`;
    return httpJson(url);
}


export function getJobs() {
    const url = `${BASE}/api/jobs/get-list`;
    return httpJson(url);
}


export function applyToJob(payload) {
    const url = `${BASE}/api/candidate/apply-to-job`;
    return httpJson(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
    });
}

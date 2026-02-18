import { useEffect, useMemo, useState } from "react";
import { getCandidateByEmail, getJobs, applyToJob } from "./api";

const EMAIL = import.meta.env.VITE_CANDIDATE_EMAIL;

export default function App() {
  const [candidate, setCandidate] = useState(null);
  const [jobs, setJobs] = useState([]);
  const [repoUrls, setRepoUrls] = useState({}); // { [jobId]: url }
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [applying, setApplying] = useState({}); // { [jobId]: boolean }
  const [result, setResult] = useState({});     // { [jobId]: "ok" | "fail" | "" }

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        setError("");

        const cand = await getCandidateByEmail(EMAIL);
        setCandidate(cand);

        const jobsList = await getJobs();
        setJobs(jobsList);
      } catch (e) {
        setError(e.message || "Error cargando datos");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  function onChangeUrl(jobId, value) {
    setRepoUrls((prev) => ({ ...prev, [jobId]: value }));
  }

  function isValidGithubUrl(url) {
    // simple: no vacío + que tenga github.com
    if (!url) return false;
    return url.includes("github.com/");
  }

  async function onApply(job) {
    const jobId = job.id;
    const repoUrl = (repoUrls[jobId] || "").trim();

    if (!isValidGithubUrl(repoUrl)) {
      setResult((p) => ({ ...p, [jobId]: "fail" }));
      alert("Poné una URL válida de GitHub para este puesto.");
      return;
    }

    try {
      setApplying((p) => ({ ...p, [jobId]: true }));
      setResult((p) => ({ ...p, [jobId]: "" }));

      // Payload típico (ajustable según consigna)
      const payload = {
        email: candidate.email,          // o EMAIL
        jobId: jobId,
        // algunos challenges piden también candidateRef / apiToken
        candidateRef: candidate.candidateRef,
        repoUrl: repoUrl,
      };

      const res = await applyToJob(payload);

      // En la imagen aparece una respuesta tipo { ok: true } (o similar)
      if (res?.ok === true || res?.success === true) {
        setResult((p) => ({ ...p, [jobId]: "ok" }));
      } else {
        setResult((p) => ({ ...p, [jobId]: "fail" }));
      }
    } catch (e) {
      setResult((p) => ({ ...p, [jobId]: "fail" }));
      alert(e.message || "No se pudo aplicar");
    } finally {
      setApplying((p) => ({ ...p, [jobId]: false }));
    }
  }

  if (loading) return <div style={{ padding: 24 }}>Cargando...</div>;
  if (error) return <div style={{ padding: 24, color: "crimson" }}>Error: {error}</div>;

  return (
    <div style={{ padding: 24, maxWidth: 900, margin: "0 auto" }}>
      <h1>Nimble Gravity — Challenge</h1>

      <div style={{ marginBottom: 16, opacity: 0.8 }}>
        Candidata: <b>{candidate?.firstName} {candidate?.lastName}</b> — {candidate?.email}
      </div>

      <ul style={{ listStyle: "none", padding: 0, display: "grid", gap: 12 }}>
        {jobs.map((job) => {
          const jobId = job.id;
          const state = result[jobId];

          return (
            <li key={jobId} style={{ border: "1px solid #ddd", borderRadius: 10, padding: 14 }}>
              <div style={{ display: "flex", justifyContent: "space-between", gap: 12, alignItems: "center" }}>
                <div>
                  <div style={{ fontSize: 16, fontWeight: 700 }}>{job.title}</div>
                  <div style={{ fontSize: 12, opacity: 0.7 }}>ID: {jobId}</div>
                </div>

                {state === "ok" && <span style={{ color: "green" }}>Aplicada ✅</span>}
                {state === "fail" && <span style={{ color: "crimson" }}>Falló ❌</span>}
              </div>

              <div style={{ marginTop: 10, display: "flex", gap: 10 }}>
                <input
                  style={{ flex: 1, padding: 10, borderRadius: 8, border: "1px solid #ccc" }}
                  placeholder="Pegá la URL de tu repo en GitHub (pública)"
                  value={repoUrls[jobId] || ""}
                  onChange={(e) => onChangeUrl(jobId, e.target.value)}
                />
                <button
                  onClick={() => onApply(job)}
                  disabled={!!applying[jobId]}
                  style={{ padding: "10px 14px", borderRadius: 8, cursor: "pointer" }}
                >
                  {applying[jobId] ? "Aplicando..." : "Aplicar"}
                </button>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}


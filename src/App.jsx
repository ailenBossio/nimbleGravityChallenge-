
import { useEffect, useState } from "react";
import { applyToJob, getCandidateByEmail, getJobs } from "./api";
import JobList from "./components/JobList";

const EMAIL = import.meta.env.VITE_CANDIDATE_EMAIL;

export default function App() {
  const [candidate, setCandidate] = useState(null);
  const [jobs, setJobs] = useState([]);

  const [repoUrls, setRepoUrls] = useState({});
  const [statusByJob, setStatusByJob] = useState({});

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [applyingJobId, setApplyingJobId] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        setError("");

        const c = await getCandidateByEmail(EMAIL);
        setCandidate(c);

        const j = await getJobs();
        console.log("Puestos:", j);
        setJobs(j);
      } catch (e) {
        setError(e.message || "Error cargando datos");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  function onRepoChange(jobId, value) {
    setRepoUrls((prev) => ({ ...prev, [jobId]: value }));
  }

  function isValidGithub(url) {
    return !!url && url.includes("github.com/");
  }

  async function onApply(job) {
    const jobId = job.id;
    const repoUrl = (repoUrls[jobId] || "").trim();

    if (!isValidGithub(repoUrl)) {
      alert("Pegá una URL válida de GitHub para este puesto.");
      return;
    }

    try {
      setApplyingJobId(jobId);

      const payload = {
        uuid: candidate?.uuid,
        jobId: jobId,
        candidateId: candidate?.candidateId,
        repoUrl: repoUrl,
        applicationId: candidate?.applicationId,
      };

      const res = await applyToJob(payload);

      const ok = res?.ok === true || res?.success === true;
      setStatusByJob((prev) => ({ ...prev, [jobId]: ok ? "ok" : "fail" }));

      if (!ok) {
        console.log("Respuesta apply:", res);
        alert("Aplicación enviada pero la respuesta no marcó OK. Revisá consola.");
      }
    } catch (e) {
      setStatusByJob((prev) => ({ ...prev, [jobId]: "fail" }));
      alert(e.message || "No se pudo aplicar");
    } finally {
      setApplyingJobId(null);
    }
  }

  if (loading) return <div style={{ padding: 20 }}>Cargando…</div>;
  if (error) return <div style={{ padding: 20, color: "crimson" }}>Error: {error}</div>;

  return (
    <div style={{ padding: 20, maxWidth: 900, margin: "0 auto" }}>
      <h1>Nimble Gravity Challenge</h1>

      <p style={{ opacity: 0.8 }}>
        Candidata:{" "}
        <b>
          {candidate?.firstName} {candidate?.lastName}
        </b>{" "}
        — {candidate?.email}
      </p>

      <JobList
        jobs={jobs}
        repoUrls={repoUrls}
        onRepoChange={onRepoChange}
        onApply={onApply}
        applyingJobId={applyingJobId}
        statusByJob={statusByJob}
      />
    </div>
  );
}

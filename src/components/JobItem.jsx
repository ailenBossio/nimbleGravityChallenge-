
export default function JobItem({
    job,
    repoValue,
    onRepoChange,
    onApply,
    isApplying,
    status,
}) {
    return (
        <div style={{ border: "1px solid #ddd", borderRadius: 10, padding: 14 }}>
            <div style={{ display: "flex", justifyContent: "space-between", gap: 12, alignItems: "center" }}>
                <div>
                    <div style={{ fontWeight: 700, fontSize: 16 }}>{job.title}</div>
                    <div style={{ fontSize: 12, opacity: 0.7 }}>ID: {job.id}</div>
                </div>

                {status === "ok" && <span style={{ color: "green" }}>Aplicada ✅</span>}
                {status === "fail" && <span style={{ color: "crimson" }}>Falló ❌</span>}
            </div>

            <div style={{ marginTop: 10, display: "flex", gap: 10 }}>
                <input
                    style={{ flex: 1, padding: 10, borderRadius: 8, border: "1px solid #ccc" }}
                    placeholder="URL del repo (GitHub)"
                    value={repoValue}
                    onChange={(e) => onRepoChange(e.target.value)}
                />
                <button
                    style={{ padding: "10px 14px", borderRadius: 8, cursor: "pointer" }}
                    onClick={onApply}
                    disabled={isApplying}
                >
                    {isApplying ? "Aplicando…" : "Aplicar"}
                </button>
            </div>
        </div>
    );
}

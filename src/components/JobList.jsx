
import JobItem from "./JobItem";

export default function JobList({
    jobs,
    repoUrls,
    onRepoChange,
    onApply,
    applyingJobId,
    statusByJob,
}) {
    return (
        <div style={{ display: "grid", gap: 12 }}>
            {jobs.map((job) => (
                <JobItem
                    key={job.id}
                    job={job}
                    repoValue={repoUrls[job.id] || ""}
                    onRepoChange={(value) => onRepoChange(job.id, value)}
                    onApply={() => onApply(job)}
                    isApplying={applyingJobId === job.id}
                    status={statusByJob[job.id] || ""}
                />
            ))}
        </div>
    );
}

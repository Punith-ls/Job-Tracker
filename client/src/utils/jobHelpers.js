/* Small shared constants and formatting helpers */

export const JOB_TYPES = ["Full-time", "Internship", "Contract"];

export const JOB_STATUSES = [
  "Applied",
  "Assessment",
  "Interview",
  "Selected",
  "Rejected",
];

// Format an ISO date string into a readable date like "15 Mar 2026"
export const formatDate = (dateValue) => {
  if (!dateValue) return "—";
  const date = new Date(dateValue);
  if (Number.isNaN(date.getTime())) return "—";

  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

// Format an ISO date string for HTML <input type="date"> (YYYY-MM-DD)
export const toInputDate = (dateValue) => {
  if (!dateValue) return "";
  const date = new Date(dateValue);
  if (Number.isNaN(date.getTime())) return "";
  return date.toISOString().split("T")[0];
};

// Today's date in YYYY-MM-DD format
export const getTodayInputDate = () => new Date().toISOString().split("T")[0];

// Calculate dashboard counts from the list of jobs
export const calculateJobStats = (jobs) => {
  const stats = {
    total: jobs.length,
    Applied: 0,
    Assessment: 0,
    Interview: 0,
    Selected: 0,
    Rejected: 0,
  };

  jobs.forEach((job) => {
    if (Object.prototype.hasOwnProperty.call(stats, job.status)) {
      stats[job.status] += 1;
    }
  });

  return stats;
};

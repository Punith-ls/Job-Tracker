import { Link } from "react-router-dom";
import { EditIcon, ExternalLinkIcon, EyeIcon, TrashIcon } from "./Icons";
import StatusBadge from "./StatusBadge";
import { formatDate } from "../utils/jobHelpers";

function JobTable({ jobs, onView, onDelete }) {
  return (
    <div className="table-wrapper">
      <table className="jobs-table">
        <thead>
          <tr>
            <th>Company Name</th>
            <th>Job Role</th>
            <th>Location</th>
            <th>Applied Date</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {jobs.map((job) => (
            <tr key={job._id}>
              <td className="company-cell">
                {onView ? (
                  <button
                    type="button"
                    className="company-button"
                    onClick={() => onView(job)}
                  >
                    {job.companyName}
                  </button>
                ) : (
                  job.companyName
                )}
              </td>
              <td>{job.jobRole}</td>
              <td>{job.location || "—"}</td>
              <td>{formatDate(job.appliedDate)}</td>
              <td>
                <StatusBadge status={job.status} />
              </td>
              <td>
                <div className="actions-cell">
                  {onView && (
                    <button
                      type="button"
                      className="btn-ghost"
                      title="View details"
                      aria-label={`View ${job.companyName}`}
                      onClick={() => onView(job)}
                    >
                      <EyeIcon size={16} />
                    </button>
                  )}

                  {job.jobUrl && (
                    <a
                      href={job.jobUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-ghost"
                      title="Open job posting"
                      aria-label={`Open ${job.companyName} job link`}
                    >
                      <ExternalLinkIcon size={15} />
                    </a>
                  )}

                  <Link
                    to={`/edit/${job._id}`}
                    className="btn-ghost"
                    title="Edit application"
                    aria-label={`Edit ${job.companyName}`}
                  >
                    <EditIcon size={16} />
                  </Link>

                  <button
                    type="button"
                    className="btn-ghost danger"
                    title="Delete application"
                    aria-label={`Delete ${job.companyName}`}
                    onClick={() => onDelete(job)}
                  >
                    <TrashIcon size={16} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default JobTable;

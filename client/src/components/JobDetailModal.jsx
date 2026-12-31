import { Link } from "react-router-dom";
import { CloseIcon, EditIcon, ExternalLinkIcon } from "./Icons";
import StatusBadge from "./StatusBadge";
import { formatDate } from "../utils/jobHelpers";

function JobDetailModal({ job, onClose }) {
  if (!job) return null;

  return (
    <div
      className="modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="job-detail-title"
      onClick={onClose}
    >
      <div className="modal modal-lg" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h3 id="job-detail-title" className="modal-title">
              {job.companyName}
            </h3>
            <p className="modal-subtitle">{job.jobRole}</p>
          </div>
          <button
            type="button"
            className="btn-ghost"
            onClick={onClose}
            aria-label="Close details"
          >
            <CloseIcon size={18} />
          </button>
        </div>

        <div className="modal-body">
          <div className="detail-grid">
            <div>
              <div className="detail-label">Status</div>
              <div className="detail-value">
                <StatusBadge status={job.status} />
              </div>
            </div>
            <div>
              <div className="detail-label">Applied Date</div>
              <div className="detail-value">{formatDate(job.appliedDate)}</div>
            </div>
            <div>
              <div className="detail-label">Location</div>
              <div className="detail-value">{job.location || "—"}</div>
            </div>
            <div>
              <div className="detail-label">Job Type</div>
              <div className="detail-value">{job.jobType || "Full-time"}</div>
            </div>
            <div>
              <div className="detail-label">Salary</div>
              <div className="detail-value">{job.salary || "—"}</div>
            </div>
            <div>
              <div className="detail-label">Job URL</div>
              <div className="detail-value">
                {job.jobUrl ? (
                  <a
                    href={job.jobUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="detail-link"
                  >
                    Open Posting
                    <ExternalLinkIcon size={14} />
                  </a>
                ) : (
                  "—"
                )}
              </div>
            </div>
          </div>

          <div>
            <div className="detail-label">Job Description</div>
            <div className="detail-description">
              {job.description || "No job description provided."}
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <button type="button" className="btn btn-secondary" onClick={onClose}>
            Close
          </button>
          <Link to={`/edit/${job._id}`} className="btn btn-primary">
            <EditIcon size={16} />
            Edit Application
          </Link>
        </div>
      </div>
    </div>
  );
}

export default JobDetailModal;

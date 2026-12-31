import { useCallback, useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import AlertBanner from "../components/AlertBanner";
import ConfirmModal from "../components/ConfirmModal";
import EmptyState from "../components/EmptyState";
import { PlusIcon, SearchIcon } from "../components/Icons";
import JobDetailModal from "../components/JobDetailModal";
import JobTable from "../components/JobTable";
import Loader from "../components/Loader";
import { deleteJob, fetchJobs, getErrorMessage } from "../services/jobService";
import { JOB_STATUSES } from "../utils/jobHelpers";

function ApplicationsPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const [jobs, setJobs] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [selectedJob, setSelectedJob] = useState(null);
  const [jobToDelete, setJobToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  // Display success message passed from Add/Edit page and clear history state
  useEffect(() => {
    if (location.state?.successMessage) {
      setSuccess(location.state.successMessage);
      navigate(location.pathname, { replace: true, state: {} });
    }
  }, [location.pathname, location.state, navigate]);

  const loadJobs = useCallback(async (search, status) => {
    setLoading(true);
    setError("");
    try {
      const response = await fetchJobs({ search, status });
      setJobs(response.data || []);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    // Small debounce so we don't call the API on every single keystroke immediately
    const timer = setTimeout(() => {
      loadJobs(searchTerm, statusFilter);
    }, 250);

    return () => clearTimeout(timer);
  }, [searchTerm, statusFilter, loadJobs]);

  const handleConfirmDelete = async () => {
    if (!jobToDelete) return;

    setIsDeleting(true);
    setError("");
    try {
      await deleteJob(jobToDelete._id);
      setJobs((prev) => prev.filter((job) => job._id !== jobToDelete._id));
      setSuccess(`Deleted application for ${jobToDelete.companyName}.`);
      setJobToDelete(null);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setIsDeleting(false);
    }
  };

  const hasActiveFilters = searchTerm.trim() !== "" || statusFilter !== "All";

  const clearFilters = () => {
    setSearchTerm("");
    setStatusFilter("All");
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">My Applications</h1>
          <p className="page-subtitle">
            Search, filter, update, and manage all your job applications.
          </p>
        </div>
        <Link to="/add" className="btn btn-primary">
          <PlusIcon size={16} />
          Add Application
        </Link>
      </div>

      <AlertBanner
        type="success"
        message={success}
        onClose={() => setSuccess("")}
      />
      <AlertBanner
        type="error"
        message={error}
        onClose={() => setError("")}
      />

      <section className="card">
        <div className="toolbar">
          <div className="search-box">
            <span className="search-icon">
              <SearchIcon size={16} />
            </span>
            <input
              type="search"
              className="input"
              placeholder="Search by company name or job role..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              aria-label="Search applications by company name or job role"
            />
          </div>

          <select
            className="select filter-select"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            aria-label="Filter applications by status"
          >
            <option value="All">All Statuses</option>
            {JOB_STATUSES.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>

          {hasActiveFilters && (
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={clearFilters}
            >
              Clear
            </button>
          )}

          {!loading && (
            <span className="results-meta">
              {jobs.length} {jobs.length === 1 ? "application" : "applications"}
            </span>
          )}
        </div>

        {loading ? (
          <Loader message="Loading applications..." />
        ) : jobs.length === 0 ? (
          hasActiveFilters ? (
            <EmptyState
              title="No matching applications"
              description="Try changing your search keyword or selecting a different application status."
              action={
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={clearFilters}
                >
                  Reset Filters
                </button>
              }
            />
          ) : (
            <EmptyState
              title="No job applications found"
              description="You haven't tracked any applications yet. Add your first job application to get started."
              action={
                <Link to="/add" className="btn btn-primary">
                  <PlusIcon size={16} />
                  Add Application
                </Link>
              }
            />
          )
        ) : (
          <JobTable
            jobs={jobs}
            onView={(job) => setSelectedJob(job)}
            onDelete={(job) => setJobToDelete(job)}
          />
        )}
      </section>

      <JobDetailModal job={selectedJob} onClose={() => setSelectedJob(null)} />

      <ConfirmModal
        isOpen={Boolean(jobToDelete)}
        title="Delete Application"
        message={
          jobToDelete
            ? `Are you sure you want to delete your application for ${jobToDelete.jobRole} at ${jobToDelete.companyName}? This action cannot be undone.`
            : ""
        }
        isProcessing={isDeleting}
        onConfirm={handleConfirmDelete}
        onCancel={() => setJobToDelete(null)}
      />
    </div>
  );
}

export default ApplicationsPage;

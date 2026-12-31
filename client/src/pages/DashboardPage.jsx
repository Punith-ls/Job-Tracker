import { useCallback, useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import AlertBanner from "../components/AlertBanner";
import ConfirmModal from "../components/ConfirmModal";
import EmptyState from "../components/EmptyState";
import {
  BriefcaseIcon,
  CalendarIcon,
  CheckCircleIcon,
  ClipboardIcon,
  PlusIcon,
  SendIcon,
  XCircleIcon,
} from "../components/Icons";
import JobDetailModal from "../components/JobDetailModal";
import JobTable from "../components/JobTable";
import Loader from "../components/Loader";
import StatCard from "../components/StatCard";
import { deleteJob, fetchJobs, getErrorMessage } from "../services/jobService";
import { calculateJobStats } from "../utils/jobHelpers";

function DashboardPage() {
  const location = useLocation();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(location.state?.successMessage || "");
  const [selectedJob, setSelectedJob] = useState(null);
  const [jobToDelete, setJobToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const loadJobs = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const response = await fetchJobs();
      setJobs(response.data || []);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadJobs();
  }, [loadJobs]);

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

  const stats = calculateJobStats(jobs);
  const recentJobs = jobs.slice(0, 5);

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Welcome to JobTrack</h1>
          <p className="page-subtitle">
            Track your job search journey in one place.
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

      <section className="stats-grid" aria-label="Application statistics">
        <StatCard
          label="Total Applications"
          value={stats.total}
          tone="navy"
          icon={<BriefcaseIcon size={20} />}
        />
        <StatCard
          label="Applied"
          value={stats.Applied}
          tone="blue"
          icon={<SendIcon size={19} />}
        />
        <StatCard
          label="Assessment"
          value={stats.Assessment}
          tone="purple"
          icon={<ClipboardIcon size={19} />}
        />
        <StatCard
          label="Interview"
          value={stats.Interview}
          tone="amber"
          icon={<CalendarIcon size={19} />}
        />
        <StatCard
          label="Selected"
          value={stats.Selected}
          tone="green"
          icon={<CheckCircleIcon size={20} />}
        />
        <StatCard
          label="Rejected"
          value={stats.Rejected}
          tone="red"
          icon={<XCircleIcon size={20} />}
        />
      </section>

      <section className="card">
        <div className="card-header">
          <h2 className="card-title">Recent Applications</h2>
          {jobs.length > 0 && (
            <Link to="/applications" className="btn btn-secondary btn-sm">
              View All
            </Link>
          )}
        </div>

        {loading ? (
          <Loader message="Loading your dashboard..." />
        ) : recentJobs.length === 0 ? (
          <EmptyState
            title="No job applications yet"
            description="Start adding companies and roles you have applied to so you can track every interview stage."
            action={
              <Link to="/add" className="btn btn-primary">
                <PlusIcon size={16} />
                Add Your First Application
              </Link>
            }
          />
        ) : (
          <JobTable
            jobs={recentJobs}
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

export default DashboardPage;

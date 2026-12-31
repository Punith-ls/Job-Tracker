import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import AlertBanner from "../components/AlertBanner";
import { ArrowLeftIcon } from "../components/Icons";
import JobForm from "../components/JobForm";
import Loader from "../components/Loader";
import {
  fetchJobById,
  getErrorMessage,
  updateJob,
} from "../services/jobService";

function EditApplicationPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const loadJob = async () => {
      setLoading(true);
      setError("");
      try {
        const response = await fetchJobById(id);
        setJob(response.data);
      } catch (err) {
        setError(getErrorMessage(err));
      } finally {
        setLoading(false);
      }
    };

    loadJob();
  }, [id]);

  const handleSubmit = async (formData) => {
    setIsSubmitting(true);
    setError("");
    try {
      await updateJob(id, formData);
      navigate("/applications", {
        state: {
          successMessage: `Updated application for ${formData.companyName}.`,
        },
      });
    } catch (err) {
      setError(getErrorMessage(err));
      setIsSubmitting(false);
    }
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Edit Application</h1>
          <p className="page-subtitle">
            Update job details, interview notes, or application status.
          </p>
        </div>
        <Link to="/applications" className="btn btn-secondary">
          <ArrowLeftIcon size={16} />
          Back to Applications
        </Link>
      </div>

      <AlertBanner
        type="error"
        message={error}
        onClose={() => setError("")}
      />

      {loading ? (
        <div className="card form-card">
          <Loader message="Loading application details..." />
        </div>
      ) : job ? (
        <JobForm
          initialData={job}
          submitLabel="Update Application"
          isSubmitting={isSubmitting}
          onSubmit={handleSubmit}
          onCancel={() => navigate("/applications")}
        />
      ) : null}
    </div>
  );
}

export default EditApplicationPage;

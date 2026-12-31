import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AlertBanner from "../components/AlertBanner";
import { ArrowLeftIcon } from "../components/Icons";
import JobForm from "../components/JobForm";
import { createJob, getErrorMessage } from "../services/jobService";

function AddApplicationPage() {
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (formData) => {
    setIsSubmitting(true);
    setError("");
    try {
      await createJob(formData);
      navigate("/applications", {
        state: {
          successMessage: `Added application for ${formData.companyName}.`,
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
          <h1 className="page-title">Add Application</h1>
          <p className="page-subtitle">
            Save details of a new job you have applied for.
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

      <JobForm
        submitLabel="Add Application"
        isSubmitting={isSubmitting}
        onSubmit={handleSubmit}
        onCancel={() => navigate(-1)}
      />
    </div>
  );
}

export default AddApplicationPage;

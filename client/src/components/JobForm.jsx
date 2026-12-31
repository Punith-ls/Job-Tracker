import { useEffect, useState } from "react";
import {
  getTodayInputDate,
  JOB_STATUSES,
  JOB_TYPES,
  toInputDate,
} from "../utils/jobHelpers";

const buildInitialValues = (initialData) => ({
  companyName: initialData?.companyName || "",
  jobRole: initialData?.jobRole || "",
  location: initialData?.location || "",
  jobType: initialData?.jobType || "Full-time",
  salary: initialData?.salary || "",
  appliedDate: initialData?.appliedDate
    ? toInputDate(initialData.appliedDate)
    : getTodayInputDate(),
  status: initialData?.status || "Applied",
  description: initialData?.description || "",
  jobUrl: initialData?.jobUrl || "",
});

const validateForm = (values) => {
  const errors = {};

  if (!values.companyName.trim()) {
    errors.companyName = "Company name is required.";
  } else if (values.companyName.trim().length > 100) {
    errors.companyName = "Company name cannot exceed 100 characters.";
  }

  if (!values.jobRole.trim()) {
    errors.jobRole = "Job role is required.";
  } else if (values.jobRole.trim().length > 100) {
    errors.jobRole = "Job role cannot exceed 100 characters.";
  }

  if (values.location.trim().length > 100) {
    errors.location = "Location cannot exceed 100 characters.";
  }

  if (values.salary.trim().length > 60) {
    errors.salary = "Salary cannot exceed 60 characters.";
  }

  if (values.description.trim().length > 2000) {
    errors.description = "Description cannot exceed 2000 characters.";
  }

  if (values.jobUrl.trim()) {
    try {
      const parsed = new URL(values.jobUrl.trim());
      if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
        errors.jobUrl = "Job URL must start with http:// or https://";
      }
    } catch {
      errors.jobUrl = "Please enter a valid URL starting with http:// or https://";
    }
  }

  return errors;
};

function JobForm({
  initialData = null,
  onSubmit,
  onCancel,
  submitLabel = "Save Application",
  isSubmitting = false,
}) {
  const [formData, setFormData] = useState(() =>
    buildInitialValues(initialData)
  );
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setFormData(buildInitialValues(initialData));
  }, [initialData]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validateForm(formData);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    onSubmit({
      companyName: formData.companyName.trim(),
      jobRole: formData.jobRole.trim(),
      location: formData.location.trim(),
      jobType: formData.jobType,
      salary: formData.salary.trim(),
      appliedDate: formData.appliedDate || getTodayInputDate(),
      status: formData.status,
      description: formData.description.trim(),
      jobUrl: formData.jobUrl.trim(),
    });
  };

  return (
    <form className="card form-card" onSubmit={handleSubmit} noValidate>
      <div className="card-body">
        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="companyName" className="form-label">
              Company Name<span className="required-mark">*</span>
            </label>
            <input
              id="companyName"
              name="companyName"
              type="text"
              className={`input ${errors.companyName ? "error" : ""}`}
              placeholder="e.g., Frigga Cloud Labs"
              value={formData.companyName}
              onChange={handleChange}
            />
            {errors.companyName && (
              <span className="field-error">{errors.companyName}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="jobRole" className="form-label">
              Job Role<span className="required-mark">*</span>
            </label>
            <input
              id="jobRole"
              name="jobRole"
              type="text"
              className={`input ${errors.jobRole ? "error" : ""}`}
              placeholder="e.g., Software Developer Intern"
              value={formData.jobRole}
              onChange={handleChange}
            />
            {errors.jobRole && (
              <span className="field-error">{errors.jobRole}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="location" className="form-label">
              Location
            </label>
            <input
              id="location"
              name="location"
              type="text"
              className={`input ${errors.location ? "error" : ""}`}
              placeholder="e.g., Bengaluru / Remote"
              value={formData.location}
              onChange={handleChange}
            />
            {errors.location && (
              <span className="field-error">{errors.location}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="jobType" className="form-label">
              Job Type
            </label>
            <select
              id="jobType"
              name="jobType"
              className="select"
              value={formData.jobType}
              onChange={handleChange}
            >
              {JOB_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="salary" className="form-label">
              Salary
            </label>
            <input
              id="salary"
              name="salary"
              type="text"
              className={`input ${errors.salary ? "error" : ""}`}
              placeholder="e.g., ₹25,000/month or ₹6 LPA"
              value={formData.salary}
              onChange={handleChange}
            />
            {errors.salary && (
              <span className="field-error">{errors.salary}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="appliedDate" className="form-label">
              Applied Date
            </label>
            <input
              id="appliedDate"
              name="appliedDate"
              type="date"
              className="input"
              value={formData.appliedDate}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="status" className="form-label">
              Application Status
            </label>
            <select
              id="status"
              name="status"
              className="select"
              value={formData.status}
              onChange={handleChange}
            >
              {JOB_STATUSES.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="jobUrl" className="form-label">
              Job URL <span className="field-hint">(Optional)</span>
            </label>
            <input
              id="jobUrl"
              name="jobUrl"
              type="url"
              className={`input ${errors.jobUrl ? "error" : ""}`}
              placeholder="https://company.com/careers/role"
              value={formData.jobUrl}
              onChange={handleChange}
            />
            {errors.jobUrl && (
              <span className="field-error">{errors.jobUrl}</span>
            )}
          </div>

          <div className="form-group full-width">
            <label htmlFor="description" className="form-label">
              Job Description
            </label>
            <textarea
              id="description"
              name="description"
              className={`textarea ${errors.description ? "error" : ""}`}
              placeholder="Add key requirements, notes, or interview details..."
              value={formData.description}
              onChange={handleChange}
            />
            {errors.description && (
              <span className="field-error">{errors.description}</span>
            )}
          </div>
        </div>

        <div className="form-actions">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onCancel}
            disabled={isSubmitting}
          >
            Cancel
          </button>
          <button
            type="submit"
            className="btn btn-primary"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Saving..." : submitLabel}
          </button>
        </div>
      </div>
    </form>
  );
}

export default JobForm;

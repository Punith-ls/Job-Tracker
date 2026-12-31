const mongoose = require("mongoose");

const VALID_JOB_TYPES = ["Full-time", "Internship", "Contract"];
const VALID_STATUSES = [
  "Applied",
  "Assessment",
  "Interview",
  "Selected",
  "Rejected",
];

// Validates that an optional URL uses http:// or https://
const isValidUrl = (value) => {
  if (!value) return true;
  try {
    const parsed = new URL(value);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
};

const jobSchema = new mongoose.Schema(
  {
    companyName: {
      type: String,
      required: [true, "Company name is required"],
      trim: true,
      maxlength: [100, "Company name cannot exceed 100 characters"],
    },
    jobRole: {
      type: String,
      required: [true, "Job role is required"],
      trim: true,
      maxlength: [100, "Job role cannot exceed 100 characters"],
    },
    location: {
      type: String,
      trim: true,
      default: "",
      maxlength: [100, "Location cannot exceed 100 characters"],
    },
    jobType: {
      type: String,
      enum: {
        values: VALID_JOB_TYPES,
        message: "Job type must be Full-time, Internship, or Contract",
      },
      default: "Full-time",
    },
    salary: {
      type: String,
      trim: true,
      default: "",
      maxlength: [60, "Salary cannot exceed 60 characters"],
    },
    appliedDate: {
      type: Date,
      default: Date.now,
    },
    status: {
      type: String,
      enum: {
        values: VALID_STATUSES,
        message:
          "Status must be Applied, Assessment, Interview, Selected, or Rejected",
      },
      default: "Applied",
    },
    description: {
      type: String,
      trim: true,
      default: "",
      maxlength: [2000, "Description cannot exceed 2000 characters"],
    },
    jobUrl: {
      type: String,
      trim: true,
      default: "",
      validate: {
        validator: isValidUrl,
        message: "Job URL must start with http:// or https://",
      },
    },
  },
  {
    timestamps: true,
    collection: "jobs",
  }
);

const Job = mongoose.model("Job", jobSchema);

module.exports = {
  Job,
  VALID_JOB_TYPES,
  VALID_STATUSES,
};

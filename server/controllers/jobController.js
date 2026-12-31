const { Job, VALID_STATUSES } = require("../models/Job");

// Builds a safe payload using only the allowed job fields
const buildJobPayload = (body) => ({
  companyName: typeof body.companyName === "string" ? body.companyName.trim() : body.companyName,
  jobRole: typeof body.jobRole === "string" ? body.jobRole.trim() : body.jobRole,
  location: typeof body.location === "string" ? body.location.trim() : "",
  jobType: body.jobType || "Full-time",
  salary: typeof body.salary === "string" ? body.salary.trim() : "",
  appliedDate: body.appliedDate ? body.appliedDate : Date.now(),
  status: body.status || "Applied",
  description: typeof body.description === "string" ? body.description.trim() : "",
  jobUrl: typeof body.jobUrl === "string" ? body.jobUrl.trim() : "",
});

// Escapes special regex characters so user search input is matched literally
const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// @desc    Create a new job application
// @route   POST /api/jobs
const createJob = async (req, res, next) => {
  try {
    const payload = buildJobPayload(req.body);
    const job = await Job.create(payload);

    return res.status(201).json({
      message: "Job application added successfully",
      data: job,
    });
  } catch (error) {
    return next(error);
  }
};

// @desc    Get all job applications (supports ?search= and ?status= filters)
// @route   GET /api/jobs
const getJobs = async (req, res, next) => {
  try {
    const { search, status } = req.query;
    const filter = {};

    if (status && status !== "All") {
      if (!VALID_STATUSES.includes(status)) {
        return res.status(400).json({
          message: `Invalid status filter. Allowed values: ${VALID_STATUSES.join(", ")}`,
        });
      }
      filter.status = status;
    }

    if (search && search.trim()) {
      const safeRegex = new RegExp(escapeRegex(search.trim()), "i");
      filter.$or = [{ companyName: safeRegex }, { jobRole: safeRegex }];
    }

    const jobs = await Job.find(filter).sort({ appliedDate: -1, createdAt: -1 });

    return res.status(200).json({
      message: "Job applications retrieved successfully",
      count: jobs.length,
      data: jobs,
    });
  } catch (error) {
    return next(error);
  }
};

// @desc    Get a single job application by ID
// @route   GET /api/jobs/:id
const getJobById = async (req, res, next) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({
        message: "Job application not found",
      });
    }

    return res.status(200).json({
      message: "Job application retrieved successfully",
      data: job,
    });
  } catch (error) {
    return next(error);
  }
};

// @desc    Update an existing job application
// @route   PUT /api/jobs/:id
const updateJob = async (req, res, next) => {
  try {
    const existingJob = await Job.findById(req.params.id);

    if (!existingJob) {
      return res.status(404).json({
        message: "Job application not found",
      });
    }

    const updates = buildJobPayload({
      companyName:
        req.body.companyName !== undefined
          ? req.body.companyName
          : existingJob.companyName,
      jobRole:
        req.body.jobRole !== undefined ? req.body.jobRole : existingJob.jobRole,
      location:
        req.body.location !== undefined
          ? req.body.location
          : existingJob.location,
      jobType:
        req.body.jobType !== undefined ? req.body.jobType : existingJob.jobType,
      salary:
        req.body.salary !== undefined ? req.body.salary : existingJob.salary,
      appliedDate:
        req.body.appliedDate !== undefined
          ? req.body.appliedDate
          : existingJob.appliedDate,
      status:
        req.body.status !== undefined ? req.body.status : existingJob.status,
      description:
        req.body.description !== undefined
          ? req.body.description
          : existingJob.description,
      jobUrl:
        req.body.jobUrl !== undefined ? req.body.jobUrl : existingJob.jobUrl,
    });

    const updatedJob = await Job.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    });

    return res.status(200).json({
      message: "Job application updated successfully",
      data: updatedJob,
    });
  } catch (error) {
    return next(error);
  }
};

// @desc    Delete a job application
// @route   DELETE /api/jobs/:id
const deleteJob = async (req, res, next) => {
  try {
    const deletedJob = await Job.findByIdAndDelete(req.params.id);

    if (!deletedJob) {
      return res.status(404).json({
        message: "Job application not found",
      });
    }

    return res.status(200).json({
      message: "Job application deleted successfully",
      data: { id: deletedJob._id },
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  createJob,
  getJobs,
  getJobById,
  updateJob,
  deleteJob,
};

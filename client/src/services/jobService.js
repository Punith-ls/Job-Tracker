import axios from "axios";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Helper to extract a clear, readable error message from Axios errors
export const getErrorMessage = (error) => {
  if (error.response?.data?.message) {
    return error.response.data.message;
  }
  if (error.request) {
    return "Unable to reach the server. Please make sure the backend is running.";
  }
  return error.message || "Something went wrong. Please try again.";
};

// Retrieve all jobs (supports optional search and status filter)
export const fetchJobs = async ({ search = "", status = "All" } = {}) => {
  const params = {};
  if (search.trim()) params.search = search.trim();
  if (status && status !== "All") params.status = status;

  const response = await api.get("/jobs", { params });
  return response.data;
};

// Retrieve a single job by ID
export const fetchJobById = async (id) => {
  const response = await api.get(`/jobs/${id}`);
  return response.data;
};

// Create a new job application
export const createJob = async (jobData) => {
  const response = await api.post("/jobs", jobData);
  return response.data;
};

// Update an existing job application
export const updateJob = async (id, jobData) => {
  const response = await api.put(`/jobs/${id}`, jobData);
  return response.data;
};

// Delete a job application
export const deleteJob = async (id) => {
  const response = await api.delete(`/jobs/${id}`);
  return response.data;
};

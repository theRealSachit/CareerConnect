//DASHBOARD PAGE
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import {
  BriefcaseBusiness,
  Users,
  PlusCircle,
  ArrowRight,
  Pencil,
  Trash2
} from "lucide-react";

function Dashboard() {
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const token = localStorage.getItem("token");

  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [applications, setApplications] = useState([]);
  const [deletingId, setDeletingId] = useState("");

  useEffect(() => {
    if (user.role === "student") {
      const fetchApplications = async () => {
        try {
          setLoading(true);

          const response = await axios.get(
            `${import.meta.env.VITE_API_URL}/api/applications/my-applications`,
            {
              headers: { Authorization: `Bearer ${token}` }
            }
          );

          setApplications(response.data.applications);
        } catch (error) {
          setError("Unable to load your applications.");
        } finally {
          setLoading(false);
        }
      };

      fetchApplications();
      return;
    }

    if (user.role !== "recruiter") return;

    const fetchJobs = async () => {
      try {
        setLoading(true);

        const response = await axios.get(
          `${import.meta.env.VITE_API_URL}/api/jobs`,
          {
            headers: { Authorization: `Bearer ${token}` }
          }
        );

        const recruiterJobs = response.data.jobs.filter(
          (job) => job.recruiter?._id === user.id
        );

        setJobs(recruiterJobs);
      } catch (error) {
        setError("Unable to load your jobs.");
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, [token, user.id, user.role]);

  const handleDelete = async (jobId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this job?"
    );

    if (!confirmDelete) return;

    try {
      setDeletingId(jobId);

      await axios.delete(
        `${import.meta.env.VITE_API_URL}/api/jobs/${jobId}`,
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      setJobs((prevJobs) =>
        prevJobs.filter((job) => job._id !== jobId)
      );
    } catch (error) {
      alert(error.response?.data?.message || "Failed to delete job.");
    } finally {
      setDeletingId("");
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold text-gray-900">
        Welcome, {user.name || "User"}!
      </h1>

      <p className="text-gray-500 mt-2">
        Welcome to your CareerConnect dashboard.
      </p>

      <div className="mt-8 bg-white border border-gray-200 rounded-xl p-6">
        <h2 className="text-xl font-semibold mb-4">Account Details</h2>
        <p className="text-gray-600">Name: {user.name}</p>
        <p className="text-gray-600 mt-2">Email: {user.email}</p>
        <p className="text-gray-600 mt-2">Role: {user.role}</p>
      </div>

      {user.role === "recruiter" && (
        <div className="mt-10">
          <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
            <h2 className="text-2xl font-bold">Recruiter Dashboard</h2>

            <div className="flex flex-wrap gap-3">
              <Link
                to="/create-job"
                className="rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
              >
                + Post a Job
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
            <div className="bg-blue-50 rounded-xl p-6">
              <BriefcaseBusiness className="text-blue-600 mb-3" size={28} />
              <p className="text-gray-500">Your Posted Jobs</p>
              <h3 className="text-3xl font-bold">{jobs.length}</h3>
            </div>

            <div className="bg-purple-50 rounded-xl p-6">
              <Users className="text-purple-600 mb-3" size={28} />
              <p className="text-gray-500">Manage Applicants</p>
              <p className="text-sm text-gray-500 mt-2">
                Review applications for your jobs.
              </p>
            </div>
          </div>

          <h2 className="text-xl font-semibold mb-4">Your Jobs</h2>

          {loading && <p>Loading your jobs...</p>}
          {error && <p className="text-red-500">{error}</p>}

          {!loading && jobs.length === 0 && (
            <p className="text-gray-500">
              You haven't posted any jobs yet.
            </p>
          )}

          <div className="space-y-4">
            {jobs.map((job) => (
              <div
                key={job._id}
                className="border border-gray-200 rounded-xl p-5 flex flex-col md:flex-row justify-between gap-4 md:items-center"
              >
                <div>
                  <h3 className="font-semibold text-lg">{job.title}</h3>
                  <p className="text-gray-500">
                    {job.company} · {job.location}
                  </p>
                  <p className="text-sm text-gray-400 mt-1">{job.type}</p>
                </div>

                <div className="flex flex-wrap gap-4 items-center">
                  <Link
                    to={`/jobs/${job._id}`}
                    className="text-blue-600 font-medium flex items-center gap-2"
                  >
                    View Job <ArrowRight size={16} />
                  </Link>

                  <Link
                    to={`/edit-job/${job._id}`}
                    className="text-green-600 font-medium flex items-center gap-2"
                  >
                    Edit <Pencil size={16} />
                  </Link>

                  <Link
                    to={`/jobs/${job._id}/applicants`}
                    className="text-purple-600 font-medium flex items-center gap-2"
                  >
                    Applicants <Users size={16} />
                  </Link>

                  <button
                    onClick={() => handleDelete(job._id)}
                    disabled={deletingId === job._id}
                    className="text-red-600 font-medium flex items-center gap-2 disabled:opacity-50"
                  >
                    <Trash2 size={16} />
                    {deletingId === job._id ? "Deleting..." : "Delete"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {user.role === "student" && (
        <div className="mt-10">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold">My Applications</h2>

            <Link
              to="/jobs"
              className="bg-blue-600 text-white px-5 py-3 rounded-lg"
            >
              Explore Jobs
            </Link>
          </div>

          {loading && <p>Loading applications...</p>}
          {error && <p className="text-red-500">{error}</p>}

          {!loading && applications.length === 0 && (
            <p className="text-gray-500">
              You haven't applied for any jobs yet.
            </p>
          )}

          <div className="space-y-4">
            {applications.map((application) => (
              <div
                key={application._id}
                className="border border-gray-200 rounded-xl p-5 bg-white"
              >
                <h3 className="text-lg font-semibold">
                  {application.job?.title}
                </h3>

                <p className="text-gray-500">
                  {application.job?.company} · {application.job?.location}
                </p>

                <p className="mt-3 text-sm text-gray-500">
                  Applied on: {new Date(application.createdAt).toLocaleDateString()}
                </p>

                <span
                  className={`inline-block mt-3 px-3 py-1 rounded-full text-sm font-medium ${application.status === "Shortlisted"
                      ? "bg-green-100 text-green-700"
                      : application.status === "Rejected"
                        ? "bg-red-100 text-red-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                >
                  {application.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default Dashboard;

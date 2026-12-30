//JobDetails.jsx
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import axios from "axios";
import {
  MapPin,
  BriefcaseBusiness,
  CalendarDays,
  ArrowLeft
} from "lucide-react";

function JobDetails() {
  const { id } = useParams();
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const token = localStorage.getItem("token");

  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [coverLetter, setCoverLetter] = useState("");
  const [applying, setApplying] = useState(false);
  const [message, setMessage] = useState("");
  const [alreadyApplied, setAlreadyApplied] = useState(false);

  useEffect(() => {
    const fetchJob = async () => {
      try {
        const response = await axios.get(
          `${import.meta.env.VITE_API_URL}/api/jobs/${id}`
        );
        setJob(response.data.job);
      } catch (error) {
        setError("Job not found or unavailable.");
      } finally {
        setLoading(false);
      }
    };

    fetchJob();
  }, [id]);

  useEffect(() => {
    if (!token || user.role !== "student") return;

    const checkApplication = async () => {
      try {
        const response = await axios.get(
          `${import.meta.env.VITE_API_URL}/api/applications/my-applications`,
          {
            headers: { Authorization: `Bearer ${token}` }
          }
        );

        setAlreadyApplied(
          response.data.applications.some(
            (application) => application.job?._id === id
          )
        );
      } catch (error) {
        console.error("Could not check application status.");
      }
    };

    checkApplication();
  }, [id, token, user.role]);

  const handleApply = async (e) => {
    e.preventDefault();

    try {
      setApplying(true);
      setMessage("");

      await axios.post(
        `${import.meta.env.VITE_API_URL}/api/applications/${id}`,
        { coverLetter },
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      setAlreadyApplied(true);
      setCoverLetter("");
      setMessage("Application submitted successfully!");
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Failed to submit application."
      );
    } finally {
      setApplying(false);
    }
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading job details...</div>;
  }

  if (error || !job) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <h1 className="text-3xl font-bold text-gray-900">Job Not Found</h1>
        <Link to="/jobs" className="mt-4 text-blue-600 hover:underline">
          Back to Jobs
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-12">
      <div className="max-w-5xl mx-auto">
        <Link to="/jobs" className="inline-flex items-center gap-2 text-gray-600 hover:text-blue-600 mb-8">
          <ArrowLeft size={18} />
          Back to Jobs
        </Link>

        <div className="bg-white rounded-2xl border border-gray-200 p-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <span className="text-sm font-medium text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
                {job.type}
              </span>

              <h1 className="text-3xl font-bold text-gray-900 mt-4">
                {job.title}
              </h1>

              <p className="text-lg text-gray-600 mt-2">{job.company}</p>
            </div>

            {!token ? (
              <Link to="/login" className="bg-blue-600 text-white px-7 py-3 rounded-lg font-semibold text-center hover:bg-blue-700 transition">
                Login to Apply
              </Link>
            ) : user.role === "student" ? (
              alreadyApplied ? (
                <span className="bg-green-100 text-green-700 px-6 py-3 rounded-lg font-semibold">
                  Already Applied
                </span>
              ) : (
                <a href="#application-form" className="bg-blue-600 text-white px-7 py-3 rounded-lg font-semibold text-center hover:bg-blue-700 transition">
                  Apply Now
                </a>
              )
            ) : (
              <span className="bg-gray-100 text-gray-600 px-6 py-3 rounded-lg font-medium">
                Recruiter Account
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 border-y border-gray-200 py-7 my-8">
            <div className="flex items-center gap-3">
              <MapPin className="text-blue-600" />
              <div>
                <p className="text-sm text-gray-500">Location</p>
                <p className="font-medium">{job.location}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <BriefcaseBusiness className="text-blue-600" />
              <div>
                <p className="text-sm text-gray-500">Workplace</p>
                <p className="font-medium">{job.workplace}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <CalendarDays className="text-blue-600" />
              <div>
                <p className="text-sm text-gray-500">Posted On</p>
                <p className="font-medium">
                  {new Date(job.createdAt).toLocaleDateString()}
                </p>
              </div>
            </div>
          </div>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">Salary</h2>
            <p className="text-gray-700">{job.salary}</p>
          </section>

          <section className="mt-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Required Skills</h2>
            <div className="flex flex-wrap gap-3">
              {job.skills?.map(skill => (
                <span key={skill} className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg text-sm">
                  {skill}
                </span>
              ))}
            </div>
          </section>

          <section className="mt-8">
            <h2 className="text-xl font-bold text-gray-900 mb-3">
              About This Opportunity
            </h2>
            <p className="text-gray-600 leading-7 whitespace-pre-line">
              {job.description}
            </p>
          </section>

          {token && user.role === "student" && !alreadyApplied && (
            <section id="application-form" className="mt-10 border-t border-gray-200 pt-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Apply for this Position
              </h2>

              <form onSubmit={handleApply}>
                <label className="block text-gray-700 font-medium mb-2">
                  Cover Letter
                </label>

                <textarea
                  value={coverLetter}
                  onChange={(e) => setCoverLetter(e.target.value)}
                  rows="6"
                  maxLength={2000}
                  placeholder="Tell the recruiter why you're suitable for this role..."
                  className="w-full border border-gray-300 rounded-lg p-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />

                <p className="text-sm text-gray-400 mt-1">
                  {coverLetter.length}/2000 characters
                </p>

                {message && (
                  <p className="mt-3 text-sm text-red-600">{message}</p>
                )}

                <button
                  type="submit"
                  disabled={applying}
                  className="mt-5 bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 disabled:opacity-50"
                >
                  {applying ? "Submitting..." : "Submit Application"}
                </button>
              </form>
            </section>
          )}

          {message && alreadyApplied && (
            <p className="mt-6 text-green-600 font-medium">{message}</p>
          )}
        </div>
      </div>
    </div>
  );
}
export default JobDetails;

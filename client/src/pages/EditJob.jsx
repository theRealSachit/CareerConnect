//EditJob.jsx
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

function EditJob() {
  const { id } = useParams();
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const [form, setForm] = useState({
    title: "",
    company: "",
    description: "",
    location: "",
    workplace: "On-site",
    type: "Internship",
    salary: "",
    skills: "",
    experience: "Fresher",
    applicationDeadline: ""
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchJob = async () => {
      try {
        const response = await axios.get(
          `${import.meta.env.VITE_API_URL}/api/jobs/${id}`
        );

        const job = response.data.job;

        setForm({
          title: job.title || "",
          company: job.company || "",
          description: job.description || "",
          location: job.location || "",
          workplace: job.workplace || "On-site",
          type: job.type || "Internship",
          salary: job.salary || "",
          skills: job.skills?.join(", ") || "",
          experience: job.experience || "Fresher",
          applicationDeadline: job.applicationDeadline
            ? new Date(job.applicationDeadline).toISOString().split("T")[0]
            : ""
        });
      } catch (error) {
        setError(error.response?.data?.message || "Unable to load job details.");
      } finally {
        setLoading(false);
      }
    };

    fetchJob();
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setError("");

      await axios.put(
        `${import.meta.env.VITE_API_URL}/api/jobs/${id}`,
        {
          ...form,
          skills: form.skills
            .split(",")
            .map(skill => skill.trim())
            .filter(Boolean),
          applicationDeadline: form.applicationDeadline || null
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      navigate("/dashboard");
    } catch (error) {
      setError(error.response?.data?.message || "Failed to update job.");
    } finally {
      setSaving(false);
    }
  };

  const inputClass =
    "w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-600";

  if (loading) {
    return <p className="text-center py-20">Loading job details...</p>;
  }

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-12">
      <div className="mx-auto max-w-3xl rounded-2xl bg-white p-8 shadow-sm">
        <h1 className="mb-2 text-3xl font-bold text-gray-900">
          Edit Job
        </h1>

        <p className="mb-8 text-gray-500">
          Update the details of your job posting.
        </p>

        {error && (
          <p className="mb-5 rounded-lg bg-red-50 p-3 text-red-600">
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="mb-2 block font-medium">Job Title</label>
            <input
              className={inputClass}
              name="title"
              value={form.title}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label className="mb-2 block font-medium">Company</label>
            <input
              className={inputClass}
              name="company"
              value={form.company}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label className="mb-2 block font-medium">Description</label>
            <textarea
              className={inputClass}
              name="description"
              value={form.description}
              onChange={handleChange}
              rows="5"
              required
            />
          </div>

          <div>
            <label className="mb-2 block font-medium">Location</label>
            <input
              className={inputClass}
              name="location"
              value={form.location}
              onChange={handleChange}
              required
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-2 block font-medium">Workplace</label>
              <select
                className={inputClass}
                name="workplace"
                value={form.workplace}
                onChange={handleChange}
              >
                <option>On-site</option>
                <option>Remote</option>
                <option>Hybrid</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block font-medium">Job Type</label>
              <select
                className={inputClass}
                name="type"
                value={form.type}
                onChange={handleChange}
              >
                <option>Internship</option>
                <option>Full-time</option>
                <option>Part-time</option>
                <option>Contract</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block font-medium">Salary</label>
              <input
                className={inputClass}
                name="salary"
                value={form.salary}
                onChange={handleChange}
              />
            </div>

            <div>
              <label className="mb-2 block font-medium">Experience</label>
              <input
                className={inputClass}
                name="experience"
                value={form.experience}
                onChange={handleChange}
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block font-medium">Required Skills</label>
            <input
              className={inputClass}
              name="skills"
              value={form.skills}
              onChange={handleChange}
              placeholder="React, Node.js, MongoDB"
            />
          </div>

          <div>
            <label className="mb-2 block font-medium">
              Application Deadline
            </label>
            <input
              className={inputClass}
              type="date"
              name="applicationDeadline"
              value={form.applicationDeadline}
              onChange={handleChange}
            />
          </div>

          <div className="flex gap-4">
            <button
              type="submit"
              disabled={saving}
              className="flex-1 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
            >
              {saving ? "Saving..." : "Save Changes"}
            </button>

            <button
              type="button"
              onClick={() => navigate("/dashboard")}
              className="rounded-lg border border-gray-300 px-6 py-3 font-medium hover:bg-gray-100"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditJob;

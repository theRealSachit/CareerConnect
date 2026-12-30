//CREATE JOB PAGE
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function CreateJob() {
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

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setMessage("");

    try {
      await axios.post(
        `${import.meta.env.VITE_API_URL}/api/jobs`,
        {
          ...form,
          skills: form.skills.split(",").map(skill => skill.trim()).filter(Boolean)
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setMessage("Job posted successfully!");
      setTimeout(() => navigate("/dashboard"), 1200);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to post job.");
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-600";

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-12">
      <div className="mx-auto max-w-3xl rounded-2xl bg-white p-8 shadow-sm">
        <h1 className="mb-2 text-3xl font-bold text-gray-900">
          Post a Job
        </h1>
        <p className="mb-8 text-gray-500">
          Enter the details to publish a new opportunity.
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="mb-2 block font-medium">Job Title</label>
            <input className={inputClass} name="title" value={form.title}
              onChange={handleChange} placeholder="e.g. Frontend Developer" required />
          </div>

          <div>
            <label className="mb-2 block font-medium">Company</label>
            <input className={inputClass} name="company" value={form.company}
              onChange={handleChange} placeholder="Company name" required />
          </div>

          <div>
            <label className="mb-2 block font-medium">Description</label>
            <textarea className={inputClass} name="description" value={form.description}
              onChange={handleChange} rows="5" placeholder="Describe the role..." required />
          </div>

          <div>
            <label className="mb-2 block font-medium">Location</label>
            <input className={inputClass} name="location" value={form.location}
              onChange={handleChange} placeholder="e.g. Noida, India" required />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-2 block font-medium">Workplace</label>
              <select className={inputClass} name="workplace" value={form.workplace} onChange={handleChange}>
                <option>On-site</option>
                <option>Remote</option>
                <option>Hybrid</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block font-medium">Job Type</label>
              <select className={inputClass} name="type" value={form.type} onChange={handleChange}>
                <option>Internship</option>
                <option>Full-time</option>
                <option>Part-time</option>
                <option>Contract</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block font-medium">Salary</label>
              <input className={inputClass} name="salary" value={form.salary}
                onChange={handleChange} placeholder="e.g. ₹5-8 LPA" />
            </div>

            <div>
              <label className="mb-2 block font-medium">Experience</label>
              <input className={inputClass} name="experience" value={form.experience}
                onChange={handleChange} placeholder="e.g. Fresher" />
            </div>
          </div>

          <div>
            <label className="mb-2 block font-medium">Required Skills</label>
            <input className={inputClass} name="skills" value={form.skills}
              onChange={handleChange} placeholder="React, Node.js, MongoDB" />
            <p className="mt-1 text-sm text-gray-400">Separate skills with commas.</p>
          </div>

          <div>
            <label className="mb-2 block font-medium">Application Deadline</label>
            <input className={inputClass} type="date" name="applicationDeadline"
              value={form.applicationDeadline} onChange={handleChange} />
          </div>

          {error && <p className="text-sm text-red-600">{error}</p>}
          {message && <p className="text-sm text-green-600">{message}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:opacity-60"
          >
            {loading ? "Publishing..." : "Publish Job"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default CreateJob;

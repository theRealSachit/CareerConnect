//APPLICANTS PAGE
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { Users, CheckCircle, XCircle } from "lucide-react";

function Applicants() {
  const { jobId } = useParams();
  const token = localStorage.getItem("token");

  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchApplicants = async () => {
    try {
      const response = await axios.get(
        `${import.meta.env.VITE_API_URL}/api/applications/job/${jobId}`,
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      setApplications(response.data.applications);
    } catch (error) {
      setError(error.response?.data?.message || "Failed to load applicants.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplicants();
  }, [jobId]);

  const updateStatus = async (applicationId, status) => {
    try {
      await axios.patch(
        `${import.meta.env.VITE_API_URL}/api/applications/${applicationId}/status`,
        { status },
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      fetchApplicants();
    } catch (error) {
      setError(error.response?.data?.message || "Failed to update status.");
    }
  };

  if (loading) {
    return <div className="max-w-7xl mx-auto px-6 py-12">Loading applicants...</div>;
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="flex items-center gap-3 mb-8">
        <Users size={30} className="text-blue-600" />
        <h1 className="text-3xl font-bold">Job Applicants</h1>
      </div>

      {error && <p className="text-red-500 mb-5">{error}</p>}

      {applications.length === 0 ? (
        <p className="text-gray-500">No applications received yet.</p>
      ) : (
        <div className="space-y-5">
          {applications.map((application) => (
            <div
              key={application._id}
              className="border border-gray-200 rounded-xl p-6 bg-white"
            >
              <div className="flex flex-col md:flex-row justify-between gap-4">
                <div>
                  <h2 className="text-xl font-semibold">
                    {application.applicant?.name}
                  </h2>
                  <p className="text-gray-500 mt-1">
                    {application.applicant?.email}
                  </p>
                </div>

                <span className="font-semibold text-blue-600">
                  {application.status}
                </span>
              </div>

              <div className="mt-5">
                <h3 className="font-semibold">Cover Letter</h3>
                <p className="text-gray-600 mt-2">
                  {application.coverLetter || "No cover letter provided."}
                </p>
              </div>

              <div className="flex flex-wrap gap-3 mt-6">
                <button
                  onClick={() => updateStatus(application._id, "Shortlisted")}
                  className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
                >
                  <CheckCircle size={17} />
                  Shortlist
                </button>

                <button
                  onClick={() => updateStatus(application._id, "Rejected")}
                  className="flex items-center gap-2 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
                >
                  <XCircle size={17} />
                  Reject
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Applicants;

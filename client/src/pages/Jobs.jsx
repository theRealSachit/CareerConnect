import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { Search, SlidersHorizontal, X } from "lucide-react";
import JobListingCard from "../components/jobs/JobListingCard";

function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState("");
  const [type, setType] = useState("All");
  const [workplace, setWorkplace] = useState("All");
  const [location, setLocation] = useState("All");
  const [sort, setSort] = useState("newest");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const jobsPerPage = 6;

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const response = await axios.get(`${import.meta.env.VITE_API_URL}/api/jobs`);
        setJobs(response.data.jobs);
      } catch (error) {
        setError("Failed to load jobs. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, []);

  const locations = useMemo(() => {
    return [...new Set(jobs.map(job => job.location).filter(Boolean))].sort();
  }, [jobs]);

  const filteredJobs = useMemo(() => {
    let result = jobs.filter(job => {
      const query = search.toLowerCase().trim();

      const matchesSearch =
        !query ||
        job.title?.toLowerCase().includes(query) ||
        job.company?.toLowerCase().includes(query) ||
        job.location?.toLowerCase().includes(query) ||
        job.skills?.some(skill =>
          String(skill).toLowerCase().includes(query)
        );

      const matchesType = type === "All" || job.type === type;
      const matchesWorkplace =
        workplace === "All" || job.workplace === workplace;
      const matchesLocation =
        location === "All" || job.location === location;

      return (
        matchesSearch &&
        matchesType &&
        matchesWorkplace &&
        matchesLocation
      );
    });

    result.sort((a, b) => {
      const dateA = new Date(a.createdAt);
      const dateB = new Date(b.createdAt);

      return sort === "newest" ? dateB - dateA : dateA - dateB;
    });

    return result;
  }, [jobs, search, type, workplace, location, sort]);

  useEffect(() => {
    setPage(1);
  }, [search, type, workplace, location, sort]);

  const totalPages = Math.ceil(filteredJobs.length / jobsPerPage);

  const currentJobs = filteredJobs.slice(
    (page - 1) * jobsPerPage,
    page * jobsPerPage
  );

  const clearFilters = () => {
    setSearch("");
    setType("All");
    setWorkplace("All");
    setLocation("All");
    setSort("newest");
    setPage(1);
  };

  const hasFilters =
    search || type !== "All" || workplace !== "All" || location !== "All";

  return (
    <section className="bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-6 py-14">
        <div>
          <p className="text-blue-600 font-semibold text-sm">
            EXPLORE OPPORTUNITIES
          </p>

          <h1 className="text-4xl font-bold text-slate-900 mt-2">
            Find Your Next Opportunity
          </h1>

          <p className="text-slate-500 mt-3">
            Discover jobs and internships that match your ambitions.
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-4 mt-8 flex items-center gap-3">
          <Search className="text-slate-400" />

          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search jobs, companies, locations or skills..."
            className="w-full outline-none"
          />
        </div>

        <div className="flex items-center gap-2 mt-8 mb-5 text-slate-700 font-semibold">
          <SlidersHorizontal size={18} />
          Filters
        </div>

        <div className="flex flex-wrap gap-4">
          <select
            value={type}
            onChange={e => setType(e.target.value)}
            className="border rounded-lg bg-white px-4 py-3"
          >
            <option value="All">All Job Types</option>
            <option>Internship</option>
            <option>Full-time</option>
            <option>Part-time</option>
            <option>Contract</option>
          </select>

          <select
            value={workplace}
            onChange={e => setWorkplace(e.target.value)}
            className="border rounded-lg bg-white px-4 py-3"
          >
            <option value="All">All Workplaces</option>
            <option>Remote</option>
            <option>Hybrid</option>
            <option>On-site</option>
          </select>

          <select
            value={location}
            onChange={e => setLocation(e.target.value)}
            className="border rounded-lg bg-white px-4 py-3"
          >
            <option value="All">All Locations</option>
            {locations.map(item => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>

          <select
            value={sort}
            onChange={e => setSort(e.target.value)}
            className="border rounded-lg bg-white px-4 py-3"
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
          </select>

          {hasFilters && (
            <button
              onClick={clearFilters}
              className="flex items-center gap-2 text-red-600 font-medium px-3 py-2"
            >
              <X size={16} />
              Clear Filters
            </button>
          )}
        </div>

        <div className="flex justify-between items-center mt-10 mb-5">
          <h2 className="text-xl font-bold text-slate-900">
            Available Opportunities
          </h2>

          <p className="text-sm text-slate-500">
            {filteredJobs.length} jobs found
          </p>
        </div>

        {loading ? (
          <div className="text-center py-12 text-slate-500">
            Loading opportunities...
          </div>
        ) : error ? (
          <div className="bg-white rounded-xl border p-12 text-center text-red-500">
            {error}
          </div>
        ) : currentJobs.length > 0 ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {currentJobs.map(job => (
                <JobListingCard key={job._id} job={job} />
              ))}
            </div>

            {totalPages > 1 && (
              <div className="flex justify-center items-center gap-4 mt-10">
                <button
                  onClick={() => setPage(prev => prev - 1)}
                  disabled={page === 1}
                  className="rounded-lg border px-4 py-2 disabled:opacity-40"
                >
                  Previous
                </button>

                <span className="text-sm text-slate-600">
                  Page {page} of {totalPages}
                </span>

                <button
                  onClick={() => setPage(prev => prev + 1)}
                  disabled={page === totalPages}
                  className="rounded-lg border px-4 py-2 disabled:opacity-40"
                >
                  Next
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="bg-white rounded-xl border p-12 text-center text-slate-500">
            No opportunities match your search.
          </div>
        )}
      </div>
    </section>
  );
}

export default Jobs;

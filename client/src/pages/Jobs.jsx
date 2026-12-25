
import { useMemo, useState } from 'react'
import { Search, SlidersHorizontal } from 'lucide-react'
import jobs from '../data/jobs'
import JobListingCard from '../components/jobs/JobListingCard'

function Jobs() {
  const [search, setSearch] = useState('')
  const [type, setType] = useState('All')
  const [workplace, setWorkplace] = useState('All')
  const [sort, setSort] = useState('newest')

  const filteredJobs = useMemo(() => {
    let result = jobs.filter(job => {
      const query = search.toLowerCase()

      const matchesSearch =
        job.title.toLowerCase().includes(query) ||
        job.company.toLowerCase().includes(query) ||
        job.skills.some(skill => skill.toLowerCase().includes(query))

      const matchesType = type === 'All' || job.type === type
      const matchesWorkplace =
        workplace === 'All' || job.workplace === workplace

      return matchesSearch && matchesType && matchesWorkplace
    })

    if (sort === 'newest') {
      result.sort((a, b) => new Date(b.posted) - new Date(a.posted))
    }

    return result
  }, [search, type, workplace, sort])

  return (
    <section className="bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-6 py-14">
        <div>
          <p className="text-blue-600 font-semibold text-sm">EXPLORE OPPORTUNITIES</p>
          <h1 className="text-4xl font-bold text-slate-900 mt-2">Find Your Next Opportunity</h1>
          <p className="text-slate-500 mt-3">Discover jobs and internships that match your ambitions.</p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-4 mt-8 flex items-center gap-3">
          <Search className="text-slate-400" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search jobs, companies or skills..."
            className="w-full outline-none"
          />
        </div>

        <div className="flex items-center gap-2 mt-8 mb-5 text-slate-700 font-semibold">
          <SlidersHorizontal size={18} />
          Filters
        </div>

        <div className="flex flex-wrap gap-4">
          <select value={type} onChange={e => setType(e.target.value)} className="border rounded-lg bg-white px-4 py-3">
            <option>All</option>
            <option>Internship</option>
            <option>Full-time</option>
          </select>

          <select value={workplace} onChange={e => setWorkplace(e.target.value)} className="border rounded-lg bg-white px-4 py-3">
            <option>All</option>
            <option>Remote</option>
            <option>Hybrid</option>
            <option>On-site</option>
          </select>

          <select value={sort} onChange={e => setSort(e.target.value)} className="border rounded-lg bg-white px-4 py-3">
            <option value="newest">Newest first</option>
          </select>
        </div>

        <div className="flex justify-between items-center mt-10 mb-5">
          <h2 className="text-xl font-bold text-slate-900">Available Opportunities</h2>
          <p className="text-sm text-slate-500">{filteredJobs.length} jobs found</p>
        </div>

        {filteredJobs.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredJobs.map(job => (
              <JobListingCard key={job.id} job={job} />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-xl border p-12 text-center text-slate-500">
            No opportunities match your search.
          </div>
        )}
      </div>
    </section>
  )
}

export default Jobs

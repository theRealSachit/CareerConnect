
import { MapPin, BriefcaseBusiness, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

function JobListingCard({ job }) {
  return (
    <article className="bg-white border border-slate-200 rounded-xl p-6 hover:shadow-md transition">
      <div className="flex justify-between items-start">
        <div className="w-12 h-12 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-xl">
          {job.company.charAt(0)}
        </div>

        <span className="text-xs bg-blue-50 text-blue-600 px-3 py-1 rounded-full">
          {job.type}
        </span>
      </div>

      <h2 className="text-xl font-bold text-slate-900 mt-5">
        {job.title}
      </h2>

      <p className="text-slate-500 mt-1">{job.company}</p>

      <div className="flex flex-wrap gap-4 mt-4 text-sm text-slate-500">
        <span className="flex items-center gap-1">
          <MapPin size={16} /> {job.location}
        </span>
        <span className="flex items-center gap-1">
          <BriefcaseBusiness size={16} /> {job.workplace}
        </span>
      </div>

      <div className="flex flex-wrap gap-2 mt-5">
        {job.skills.map(skill => (
          <span key={skill} className="text-xs bg-slate-100 text-slate-600 px-3 py-1 rounded-full">
            {skill}
          </span>
        ))}
      </div>

      <div className="border-t border-slate-100 mt-5 pt-4 flex justify-between items-center">
        <div>
          <p className="text-xs text-slate-400">Compensation</p>
          <p className="font-semibold text-slate-900">{job.salary}</p>
        </div>

        <Link
          to={`/jobs/${job.id}`}
          className="flex items-center gap-1 text-blue-600 font-semibold text-sm"
        >
          View Details <ArrowUpRight size={16} />
        </Link>
      </div>
    </article>
  )
}

export default JobListingCard

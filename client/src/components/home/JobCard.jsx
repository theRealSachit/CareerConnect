
import { MapPin, BriefcaseBusiness, Clock } from 'lucide-react'

function JobCard({ job }) {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 hover:shadow-lg hover:border-blue-200 transition">

      <div className="flex justify-between items-start">
        <div className="w-12 h-12 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600 font-bold text-lg">
          {job.company.charAt(0)}
        </div>

        <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
          {job.type}
        </span>
      </div>

      <h3 className="text-lg font-bold text-slate-900 mt-5">
        {job.title}
      </h3>

      <p className="text-sm text-slate-500 mt-1">
        {job.company}
      </p>

      <div className="flex flex-wrap gap-4 mt-5 text-sm text-slate-500">
        <span className="flex items-center gap-1">
          <MapPin size={15} />
          {job.location}
        </span>

        <span className="flex items-center gap-1">
          <BriefcaseBusiness size={15} />
          {job.workplace}
        </span>
      </div>

      <div className="border-t border-slate-100 mt-5 pt-4 flex justify-between items-center">
        <div>
          <p className="text-xs text-slate-400">Salary / Stipend</p>
          <p className="font-semibold text-slate-800">{job.salary}</p>
        </div>

        <button className="text-blue-600 font-semibold text-sm hover:text-blue-800">
          View Details
        </button>
      </div>
    </div>
  )
}
export default JobCard

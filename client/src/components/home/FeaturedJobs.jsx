
import { ArrowRight } from 'lucide-react'
import JobCard from './JobCard'

const jobs = [
  {
    id: 1,
    title: 'Frontend Developer Intern',
    company: 'TechNova',
    type: 'Internship',
    location: 'Remote',
    workplace: 'Remote',
    salary: '₹15K/month'
  },
  {
    id: 2,
    title: 'React.js Developer',
    company: 'PixelCraft',
    type: 'Full-time',
    location: 'Bangalore',
    workplace: 'Hybrid',
    salary: '₹6–8 LPA'
  },
  {
    id: 3,
    title: 'Data Science Intern',
    company: 'DataSphere',
    type: 'Internship',
    location: 'Noida',
    workplace: 'On-site',
    salary: '₹20K/month'
  }
]

function FeaturedJobs() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-16">

      <div className="flex justify-between items-end mb-10">
        <div>
          <p className="text-blue-600 font-semibold text-sm">
            OPPORTUNITIES
          </p>
          <h2 className="text-3xl font-bold text-slate-900 mt-2">
            Featured Jobs
          </h2>
          <p className="text-slate-500 mt-2">
            Explore opportunities selected for your next career move.
          </p>
        </div>

        <button className="hidden md:flex items-center gap-2 text-blue-600 font-semibold">
          View all jobs <ArrowRight size={18} />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {jobs.map(job => (
          <JobCard key={job.id} job={job} />
        ))}
      </div>

    </section>
  )
}
export default FeaturedJobs

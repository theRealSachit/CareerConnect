
import { Search, MapPin } from 'lucide-react'

function Hero() {
  return (
    <section className="bg-white px-6 py-24">
      <div className="max-w-7xl mx-auto text-center">

        <span className="inline-block bg-blue-50 text-blue-600 px-4 py-2 rounded-full text-sm font-semibold">
          Your Career Journey Starts Here
        </span>

        <h1 className="text-4xl md:text-6xl font-bold text-slate-900 max-w-4xl mx-auto mt-8 leading-tight">
          Discover Opportunities.
          <span className="text-blue-600"> Build Your Future.</span>
        </h1>

        <p className="text-lg text-slate-500 max-w-2xl mx-auto mt-6">
          Discover exciting jobs and internships, connect with leading
          companies and take the next step in your professional journey.
        </p>

        <div className="max-w-4xl mx-auto mt-10 p-3 border border-slate-200 rounded-xl shadow-lg flex flex-col md:flex-row gap-3">

          <div className="flex items-center gap-3 flex-1 px-3">
            <Search className="text-slate-400" size={20} />
            <input
              type="text"
              placeholder="Job title, skills or company"
              className="w-full outline-none py-3"
            />
          </div>

          <div className="flex items-center gap-3 flex-1 px-3 md:border-l border-slate-200">
            <MapPin className="text-slate-400" size={20} />
            <input
              type="text"
              placeholder="Location"
              className="w-full outline-none py-3"
            />
          </div>

          <button className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition">
            Search Jobs
          </button>

        </div>

        <p className="text-sm text-slate-400 mt-5">
          Popular: React Developer · Data Analyst · Software Engineer · Internships
        </p>

      </div>
    </section>
  )
}
export default Hero

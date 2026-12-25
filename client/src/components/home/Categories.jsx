
import {
  Code2,
  Database,
  BrainCircuit,
  Smartphone,
  Cloud,
  Palette
} from 'lucide-react'

const categories = [
  { name: 'Web Development', openings: '120+ opportunities', icon: Code2 },
  { name: 'Data Science', openings: '85+ opportunities', icon: Database },
  { name: 'AI & Machine Learning', openings: '65+ opportunities', icon: BrainCircuit },
  { name: 'Mobile Development', openings: '50+ opportunities', icon: Smartphone },
  { name: 'Cloud & DevOps', openings: '45+ opportunities', icon: Cloud },
  { name: 'UI/UX Design', openings: '40+ opportunities', icon: Palette }
]

function Categories() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-16">
      <div className="text-center mb-10">
        <p className="text-blue-600 font-semibold text-sm">
          EXPLORE BY INTEREST
        </p>
        <h2 className="text-3xl font-bold text-slate-900 mt-2">
          Popular Career Categories
        </h2>
        <p className="text-slate-500 mt-3">
          Find opportunities that match your skills and interests.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map(({ name, openings, icon: Icon }) => (
          <div
            key={name}
            className="bg-white border border-slate-200 rounded-xl p-6 hover:border-blue-400 hover:shadow-md transition cursor-pointer"
          >
            <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center">
              <Icon size={24} />
            </div>

            <h3 className="font-bold text-slate-900 mt-5">{name}</h3>
            <p className="text-sm text-slate-500 mt-2">{openings}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
export default Categories


import {
  BriefcaseBusiness,
  GraduationCap,
  Building2,
  Users
} from 'lucide-react'

const stats = [
  { value: '10K+', label: 'Active Opportunities', icon: BriefcaseBusiness },
  { value: '5K+', label: 'Registered Students', icon: GraduationCap },
  { value: '500+', label: 'Partner Companies', icon: Building2 },
  { value: '2K+', label: 'Successful Connections', icon: Users }
]

function Stats() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-16">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
        {stats.map(({ value, label, icon: Icon }) => (
          <div key={label} className="text-center">
            <Icon className="mx-auto text-blue-600 mb-3" size={28} />
            <h3 className="text-3xl font-bold text-slate-900">{value}</h3>
            <p className="text-sm text-slate-500 mt-2">{label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
export default Stats

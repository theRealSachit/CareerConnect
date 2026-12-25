import { useParams } from 'react-router-dom'

function JobDetails() {
  const { id } = useParams()

  return (
    <section className="max-w-7xl mx-auto px-6 py-20">
      <h1 className="text-4xl font-bold">Job Details</h1>
      <p className="mt-4 text-slate-600">Job ID: {id}</p>
    </section>
  )
}

export default JobDetails
import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-blue-600">
          CareerConnect
        </Link>

        <div className="hidden md:flex gap-8 text-slate-600">
          <Link to="/">Home</Link>
          <Link to="/jobs">Find Jobs</Link>
          <Link to="/companies">Companies</Link>
          <Link to="/about">About</Link>
        </div>

        <div className="flex gap-3 items-center">
          <Link to="/login" className="text-slate-700">
            Login
          </Link>

          <Link
            to="/register"
            className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            Get Started
          </Link>
        </div>
      </div>
    </nav>
  )
}
export default Navbar
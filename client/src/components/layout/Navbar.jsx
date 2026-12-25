function Navbar() {
  return (
    <nav className="bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-blue-600">
          CareerConnect
        </h1>

        <div className="hidden md:flex gap-8 text-slate-600">
          <a href="/">Home</a>
          <a href="/jobs">Find Jobs</a>
          <a href="/companies">Companies</a>
          <a href="/about">About</a>
        </div>

        <div className="flex gap-3">
          <button className="text-slate-700">Login</button>
          <button className="bg-blue-600 text-white px-5 py-2 rounded-lg">
            Get Started
          </button>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
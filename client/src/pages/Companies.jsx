// COMPANIES PAGE
import { useState } from "react";
import { Search, MapPin, BriefcaseBusiness, Building2 } from "lucide-react";
import companies from "../data/companies";

function Companies() {
  const [search, setSearch] = useState("");

  const filteredCompanies = companies.filter((company) =>
    `${company.name} ${company.industry} ${company.location}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-12">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900">
            Explore Companies
          </h1>
          <p className="text-gray-600 mt-3">
            Discover companies and find opportunities to grow your career.
          </p>
        </div>

        <div className="max-w-xl mx-auto relative mb-10">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search companies, industries or locations..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-12 pr-4 py-4 rounded-xl border border-gray-200 bg-white outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <p className="text-gray-600 mb-6">
          Showing {filteredCompanies.length} companies
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCompanies.map((company) => (
            <div
              key={company.id}
              className="bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-lg transition"
            >
              <div className="flex items-center gap-4 mb-5">
                <div className="w-14 h-14 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center text-xl font-bold">
                  {company.name.charAt(0)}
                </div>

                <div>
                  <h2 className="text-xl font-bold text-gray-900">
                    {company.name}
                  </h2>
                  <p className="text-sm text-gray-500">
                    {company.industry}
                  </p>
                </div>
              </div>

              <p className="text-gray-600 text-sm leading-6 mb-6">
                {company.description}
              </p>

              <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
                <MapPin size={17} />
                {company.location}
              </div>

              <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
                <BriefcaseBusiness size={17} />
                {company.openings} Open Positions
              </div>

              <button
                onClick={() => window.location.href = "/jobs"}
                className="w-full py-3 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 transition"
              >
                Explore Jobs
              </button>
            </div>
          ))}
        </div>

        {filteredCompanies.length === 0 && (
          <div className="text-center py-16">
            <Building2 size={42} className="mx-auto text-gray-400 mb-4" />
            <h3 className="text-xl font-semibold text-gray-800">
              No companies found
            </h3>
            <p className="text-gray-500 mt-2">
              Try searching with a different keyword.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Companies;

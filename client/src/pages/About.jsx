//ABOUT PAGE
import { Link } from "react-router-dom";
import {
  Target,
  Eye,
  Users,
  BriefcaseBusiness,
  GraduationCap,
  ShieldCheck,
  ArrowRight
} from "lucide-react";

const features = [
  {
    icon: BriefcaseBusiness,
    title: "Discover Opportunities",
    description: "Explore internships and jobs that match your skills and career goals."
  },
  {
    icon: GraduationCap,
    title: "Student Career Growth",
    description: "Build your profile, showcase projects and apply for opportunities."
  },
  {
    icon: Users,
    title: "Connect with Recruiters",
    description: "Help recruiters discover talented students and professionals."
  },
  {
    icon: ShieldCheck,
    title: "Simplified Applications",
    description: "Keep your job applications and recruitment journey organized."
  }
];

function About() {
  return (
    <div className="bg-white">
      <section className="bg-gradient-to-br from-blue-50 via-white to-indigo-50 px-6 py-24">
        <div className="max-w-5xl mx-auto text-center">
          <span className="text-blue-600 font-semibold tracking-wide uppercase text-sm">
            About CareerConnect
          </span>
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mt-5 leading-tight">
            Connecting Talent with
            <span className="text-blue-600"> Opportunity</span>
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto mt-6 leading-8">
            CareerConnect is a job and internship platform designed to help
            students discover opportunities, connect with recruiters and
            take the next step in their careers.
          </p>
          <Link
            to="/jobs"
            className="inline-flex items-center gap-2 mt-8 bg-blue-600 text-white px-7 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            Explore Opportunities <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-12">
          <div className="bg-gray-50 rounded-2xl p-8">
            <Target className="text-blue-600" size={34} />
            <h2 className="text-2xl font-bold text-gray-900 mt-5 mb-4">
              Our Mission
            </h2>
            <p className="text-gray-600 leading-7">
              To make career opportunities more accessible by creating a
              platform where students and recruiters can connect through
              a simple and organized recruitment experience.
            </p>
          </div>

          <div className="bg-gray-50 rounded-2xl p-8">
            <Eye className="text-blue-600" size={34} />
            <h2 className="text-2xl font-bold text-gray-900 mt-5 mb-4">
              Our Vision
            </h2>
            <p className="text-gray-600 leading-7">
              To build a trusted career ecosystem that supports learning,
              professional growth and meaningful connections between
              emerging talent and organizations.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-gray-50 px-6 py-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">
              What CareerConnect Offers
            </h2>
            <p className="text-gray-600 mt-3">
              Tools to make the job discovery and recruitment journey easier.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div key={feature.title} className="bg-white p-7 rounded-2xl border border-gray-200">
                  <Icon size={30} className="text-blue-600" />
                  <h3 className="text-lg font-bold text-gray-900 mt-5 mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-6">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900">
            Your Next Opportunity Starts Here
          </h2>
          <p className="text-gray-600 mt-4">
            Explore available positions or create an account to get started.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            <Link to="/jobs" className="bg-blue-600 text-white px-7 py-3 rounded-lg font-semibold hover:bg-blue-700">
              Browse Jobs
            </Link>
            <Link to="/register" className="border border-gray-300 text-gray-700 px-7 py-3 rounded-lg font-semibold hover:bg-gray-50">
              Create Account
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;

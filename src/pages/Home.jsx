import { Link } from "react-router-dom";
import { motion } from "framer-motion";

function Home() {
  const features = [
    { icon: "✨", title: "ATS-Friendly", desc: "Optimized for applicant tracking systems" },
    { icon: "🎨", title: "5 Templates", desc: "Choose from professional designs" },
    { icon: "⚡", title: "Fast & Easy", desc: "Create in minutes, not hours" },
    { icon: "💾", title: "Save & Edit", desc: "Access your resumes anytime" },
  ];

  return (
    <div className="min-h-[90vh] bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50">
      {/* Hero Section */}
      <div className="flex flex-col items-center justify-center min-h-[70vh] text-center px-6 py-20">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-6"
        >
          <h1 className="text-6xl sm:text-7xl font-extrabold text-slate-900 mb-4 leading-tight">
            Build Your{" "}
            <span className="bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 bg-clip-text text-transparent">
              Professional Resume
            </span>
          </h1>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          className="text-xl sm:text-2xl text-gray-600 max-w-3xl mb-10 font-light"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.7 }}
        >
          Create an ATS-friendly, modern resume in minutes — simple, fast, and completely free.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="flex flex-col sm:flex-row gap-4 mb-16"
        >
          <Link
            to="/editor"
            className="group relative bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white text-lg font-semibold px-10 py-4 rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1"
          >
            <span className="relative z-10 flex items-center gap-2">
              Create My Resume
              <span className="group-hover:translate-x-1 transition-transform">🚀</span>
            </span>
          </Link>
          <Link
            to="/saved"
            className="bg-white hover:bg-gray-50 text-gray-700 border-2 border-gray-300 hover:border-gray-400 text-lg font-semibold px-10 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
          >
            View Saved Resumes
          </Link>
        </motion.div>

        {/* Illustration */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="relative"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-3xl blur-3xl opacity-20 -z-10"></div>
          <img
            src="https://blogs.manageengine.com//wp-content/uploads/2015/02/5-Best-Practices-to-Be-a-Successful-Project-Manager.jpg"
            alt="Resume"
            className="w-80 sm:w-96 rounded-2xl shadow-2xl hover:scale-105 transition-transform duration-500"
          />
        </motion.div>
      </div>

      {/* Features Section */}
      <div className="max-w-6xl mx-auto px-6 pb-20">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl font-bold text-center text-gray-800 mb-12"
        >
          Why Choose Our Resume Builder?
        </motion.h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-emerald-200 group"
            >
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">{feature.title}</h3>
              <p className="text-gray-600 text-sm">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Home;

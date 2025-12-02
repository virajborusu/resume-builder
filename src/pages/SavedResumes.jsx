import { useEffect, useState, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useReactToPrint } from "react-to-print";
import { motion } from "framer-motion";
import API from "../api/api";
import ResumePreview from "../components/ResumePreview";

function SavedResumes() {
  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchResumes = async () => {
      const userData = localStorage.getItem("user");
      if (!userData) {
        navigate("/auth");
        return;
      }

      try {
        const user = JSON.parse(userData);
        // Fetch resumes for logged-in user
        const res = await API.get("/resumes", {
          params: { userId: user.id },
        });
        setResumes(res.data);
      } catch (err) {
        console.error("Error fetching resumes:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchResumes();
  }, [navigate]);

  // Download handler for each resume
  const DownloadButton = ({ resume }) => {
    const componentRef = useRef(null);
    const handlePrint = useReactToPrint({
      contentRef: componentRef,
      documentTitle: `${resume.name || "Resume"}_${resume.id}`,
      pageStyle: `
        @page {
          size: A4;
          margin: 0;
        }
        body {
          -webkit-print-color-adjust: exact;
          print-color-adjust: exact;
        }
      `,
      onAfterPrint: () => alert("✅ Resume downloaded successfully!"),
    });

    return (
      <>
        <button
          onClick={handlePrint}
          className="flex-1 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white px-4 py-2.5 rounded-lg text-sm font-semibold shadow-md hover:shadow-lg transition-all duration-200"
        >
          📄 Download
        </button>
        <div style={{ display: "none" }}>
          <ResumePreview
            ref={componentRef}
            formData={resume}
            selectedTemplate={resume.template || "modern"}
          />
        </div>
      </>
    );
  };

  if (loading) {
    return (
      <div className="pt-24 min-h-screen bg-gradient-to-br from-gray-50 to-emerald-50 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-emerald-500 mb-4"></div>
          <p className="text-gray-600 text-lg font-medium">Loading your resumes...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-24 min-h-screen bg-gradient-to-br from-gray-50 via-emerald-50 to-teal-50">
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-extrabold text-slate-900 mb-4">
            Your{" "}
            <span className="bg-gradient-to-r from-emerald-500 to-teal-500 bg-clip-text text-transparent">
              Saved Resumes
            </span>
          </h1>
          <p className="text-gray-600 text-lg">Manage and download your professional resumes</p>
        </div>

        {resumes.length === 0 ? (
          <div className="text-center py-20">
            <div className="inline-block bg-gradient-to-br from-emerald-100 to-teal-100 rounded-full p-8 mb-6">
              <span className="text-6xl">📄</span>
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-3">No Resumes Yet</h2>
            <p className="text-gray-600 text-lg mb-8 max-w-md mx-auto">
              Start building your professional resume today. It only takes a few minutes!
            </p>
            <Link
              to="/editor"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white font-bold px-8 py-4 rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1"
            >
              <span>➕</span> Create Your First Resume
            </Link>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
              {resumes.map((resume, index) => (
                <motion.div
                  key={resume.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-emerald-200 overflow-hidden"
                >
                  {/* Card Header */}
                  <div className="bg-gradient-to-r from-emerald-500 to-teal-500 p-4 text-white">
                    <h2 className="text-xl font-bold mb-1 truncate">
                      {resume.name || "Untitled Resume"}
                    </h2>
                    {resume.title && (
                      <p className="text-sm text-emerald-100 truncate">{resume.title}</p>
                    )}
                  </div>

                  {/* Card Body */}
                  <div className="p-5">
                    <div className="space-y-2 mb-4">
                      {resume.email && (
                        <div className="flex items-center gap-2 text-gray-600">
                          <span className="text-lg">📧</span>
                          <span className="text-sm truncate">{resume.email}</span>
                        </div>
                      )}
                      {resume.phone && (
                        <div className="flex items-center gap-2 text-gray-600">
                          <span className="text-lg">📞</span>
                          <span className="text-sm">{resume.phone}</span>
                        </div>
                      )}
                      {resume.savedAt && (
                        <div className="flex items-center gap-2 text-gray-500 text-xs pt-2 border-t border-gray-100">
                          <span>🕒</span>
                          <span>Saved {new Date(resume.savedAt).toLocaleDateString()}</span>
                        </div>
                      )}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-2 flex-wrap">
                      <Link
                        to={`/editor/${resume.id}`}
                        className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2.5 rounded-lg text-sm font-semibold shadow-md hover:shadow-lg transition-all duration-200 text-center"
                      >
                        ✏️ Edit
                      </Link>
                      <DownloadButton resume={resume} />
                      <button
                        onClick={async () => {
                          if (
                            window.confirm(
                              "Are you sure you want to delete this resume?"
                            )
                          ) {
                            try {
                              await API.delete(`/resumes/${resume.id}`);
                              setResumes(
                                resumes.filter((r) => r.id !== resume.id)
                              );
                            } catch (err) {
                              alert("Error deleting resume. Please try again.");
                            }
                          }
                        }}
                        className="bg-red-500 hover:bg-red-600 text-white px-4 py-2.5 rounded-lg text-sm font-semibold shadow-md hover:shadow-lg transition-all duration-200"
                      >
                        🗑️
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
            <div className="flex justify-center mt-8">
              <Link
                to="/editor"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold px-8 py-4 rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1"
              >
                <span>➕</span> Create New Resume
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default SavedResumes;

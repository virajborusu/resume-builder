import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

function Navbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Check if user is logged in
    const userData = localStorage.getItem("user");
    if (userData) {
      setUser(JSON.parse(userData));
      setIsLoggedIn(true);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setIsLoggedIn(false);
    setUser(null);
    navigate("/");
  };

  return (
    <nav className="bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-200 fixed w-full z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
        <Link to="/" className="text-2xl font-extrabold tracking-tight">
          <span className="bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 bg-clip-text text-transparent">
            Resume<span className="text-emerald-600">Builder</span>
          </span>
        </Link>

        <div className="space-x-8 text-base font-semibold flex items-center">
          <Link
            to="/home"
            className="text-gray-700 hover:text-emerald-600 transition-colors duration-200 relative group"
          >
            Home
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-emerald-500 group-hover:w-full transition-all duration-200"></span>
          </Link>
          <Link
            to="/editor"
            className="text-gray-700 hover:text-emerald-600 transition-colors duration-200 relative group"
          >
            Create Resume
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-emerald-500 group-hover:w-full transition-all duration-200"></span>
          </Link>
          <Link
            to="/saved"
            className="text-gray-700 hover:text-emerald-600 transition-colors duration-200 relative group"
          >
            Saved Resumes
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-emerald-500 group-hover:w-full transition-all duration-200"></span>
          </Link>
          {isLoggedIn ? (
            <div className="flex items-center gap-4 ml-4 pl-4 border-l border-gray-200">
              <div className="flex items-center gap-2 bg-gradient-to-r from-emerald-50 to-teal-50 px-3 py-1.5 rounded-full">
                <span className="text-emerald-600 text-sm">👤</span>
                <span className="text-sm font-semibold text-gray-700">
                  {user?.name || user?.email?.split("@")[0]}
                </span>
              </div>
              <button
                onClick={handleLogout}
                className="bg-gradient-to-r from-rose-500 to-red-600 hover:from-rose-600 hover:to-red-700 text-white px-5 py-2 rounded-lg font-semibold shadow-md hover:shadow-lg transition-all duration-200"
              >
                Sign Out
              </button>
            </div>
          ) : (
            <Link
              to="/auth"
              className="bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white px-6 py-2 rounded-lg font-semibold shadow-md hover:shadow-lg transition-all duration-200 ml-4"
            >
              Login / Signup
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;

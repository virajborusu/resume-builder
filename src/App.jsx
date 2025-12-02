import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import ResumeEditor from "./pages/ResumeEditor";
import SavedResumes from "./pages/SavedResumes";
import Auth from "./pages/Auth";

function App() {
  return (
    <Router>
      <Navbar />
      <div className="pt-20 bg-gray-50 min-h-screen">
        <Routes>
          {/* Show Auth (Login/Signup) first when app loads */}
          <Route path="/" element={<Auth />} />
          <Route path="/home" element={<Home />} />
          <Route path="/editor" element={<ResumeEditor />} />
          <Route path="/editor/:id" element={<ResumeEditor />} />
          <Route path="/saved" element={<SavedResumes />} />
          <Route path="/auth" element={<Auth />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

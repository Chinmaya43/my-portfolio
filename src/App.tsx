import { BrowserRouter, Routes, Route } from "react-router-dom";
import ProjectDetail from "./pages/ProjectDetail";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Chatbot from "./components/Chatbot";

import Dashboard from "./pages/Dashboard";
import ResumeAnalyzer from "./components/ResumeAnalyzer";
import CaseStudy from "./pages/CaseStudy";

function App() {
  return (
    <BrowserRouter>
      <div className="ml-64 flex-1 px-10 py-8">
        {/* 🔝 Navbar */}
        <Navbar />

        {/* 🔽 Main Layout */}
        <div className="flex flex-1">

          {/* 📌 Sidebar */}
          <Sidebar />

          {/* 📄 Page Content */}
          <div className="flex-1 p-6 bg-gray-100">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/resume" element={<ResumeAnalyzer />} />
              <Route path="/case" element={<CaseStudy />} />
              <Route path="/project/:id" element={<ProjectDetail />} />
            </Routes>
          </div>

        </div>

      </div>

      {/* 🤖 Floating Chatbot */}
      <Chatbot />
    </BrowserRouter>
  );
}

export default App;
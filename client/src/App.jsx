import { useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { BriefcaseIcon, MenuIcon } from "./components/Icons";
import Sidebar from "./components/Sidebar";
import AddApplicationPage from "./pages/AddApplicationPage";
import ApplicationsPage from "./pages/ApplicationsPage";
import DashboardPage from "./pages/DashboardPage";
import EditApplicationPage from "./pages/EditApplicationPage";

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="app-shell">
      <header className="mobile-header">
        <div className="mobile-brand">
          <div className="brand-mark">
            <BriefcaseIcon size={16} />
          </div>
          <span>JobTrack</span>
        </div>
        <button
          type="button"
          className="btn-ghost"
          onClick={() => setSidebarOpen(true)}
          aria-label="Open navigation"
        >
          <MenuIcon size={22} />
        </button>
      </header>

      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <main className="main-content">
        <Routes>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/applications" element={<ApplicationsPage />} />
          <Route path="/add" element={<AddApplicationPage />} />
          <Route path="/edit/:id" element={<EditApplicationPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;

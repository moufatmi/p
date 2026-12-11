import React, { useEffect } from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';

import LaunchGate from './components/LaunchGate';
import Navbar from './components/Navbar';
import TerminalEasterEgg from './components/TerminalEasterEgg';

// Pages
import HomePage from './pages/HomePage';
import NowPage from './pages/NowPage';
import InsightsPage from './pages/InsightsPage';
import InsightArticle from './pages/InsightArticle';
import InsightsAdminPage from './pages/InsightsAdminPage';
import LabPage from './pages/LabPage';
import LabItemPage from './pages/LabItemPage';
import NotFoundPage from './pages/NotFoundPage';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const CardRedirect = () => {
  useEffect(() => {
    window.location.replace('/card.html');
  }, []);
  return null;
};

const SITE_UNLOCKED = import.meta.env.VITE_REVEAL_SITE === 'true';

function App() {
  if (!SITE_UNLOCKED) {
    return <LaunchGate />;
  }

  return (
    <Router>
      <ScrollToTop />
      <Navbar />
      <div className="min-h-screen bg-gray-50 font-sans text-gray-900">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/now" element={<NowPage />} />
          <Route path="/insights" element={<InsightsPage />} />
          <Route path="/insights/:slug" element={<InsightArticle />} />
          <Route path="/lab" element={<LabPage />} />
          <Route path="/lab/:slug" element={<LabItemPage />} />
          <Route
            path="/m-vault"
            element={<InsightsAdminPage />}
          />
          <Route path="/card" element={<CardRedirect />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
        <TerminalEasterEgg />
      </div>
    </Router>
  );
}

export default App;

import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './index.css';

// 컴포넌트 import
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';

import Activities from './pages/Activities';
import Awards from './pages/Awards';
import ClubRoom from './pages/ClubRoom';
import Projects from './pages/Projects';
import Contact from './pages/Contact';

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />

            <Route path="/activities" element={<Activities />} />
            <Route path="/awards" element={<Awards />} />
            <Route path="/members" element={<Navigate to="/" replace />} />
            <Route path="/activity-gallery" element={<Navigate to="/awards" replace />} />
            <Route path="/clubroom" element={<ClubRoom />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App; 
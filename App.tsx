
import React from 'react';
// @ts-ignore
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Home from './components/pages/Home';
import About from './components/pages/About';
import Outcomes from './components/pages/Outcomes';
import Workflow from './components/pages/Workflow';
import Extensions from './components/pages/Extensions';

const PageWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  return (
    <div key={location.pathname} className="animate-fade-in-down">
      {children}
    </div>
  );
};


const App: React.FC = () => {
  return (
    <HashRouter>
      <div className="min-h-screen bg-slate-900 text-slate-200 font-sans">
        <Header />
        <main className="pt-24 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
           <Routes>
            <Route path="/" element={<PageWrapper><Home /></PageWrapper>} />
            <Route path="/about" element={<PageWrapper><About /></PageWrapper>} />
            <Route path="/outcomes" element={<PageWrapper><Outcomes /></PageWrapper>} />
            <Route path="/workflow" element={<PageWrapper><Workflow /></PageWrapper>} />
            <Route path="/extensions" element={<PageWrapper><Extensions /></PageWrapper>} />
          </Routes>
        </main>
      </div>
    </HashRouter>
  );
};

export default App;

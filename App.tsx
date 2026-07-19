import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomeView from './components/HomeView';
import ServicesView from './components/ServicesView';
import ProjectsView from './components/ProjectsView';
import ContactView from './components/ContactView';
import { RefreshCw, ShieldCheck } from 'lucide-react';
import Logo from './components/Logo';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  // 1. Initialise Routing & Hash tracking
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      const validTabs = ['home', 'services', 'projects', 'contact'];
      if (hash && validTabs.includes(hash)) {
        setActiveTab(hash);
      } else {
        setActiveTab('home');
      }
    };

    // Run on initial page mount
    handleHashChange();

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // 2. Simulate professional agency loading sequence
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1100);
    return () => clearTimeout(timer);
  }, []);

  // Safe wrapper for transitions
  const renderActiveView = () => {
    switch (activeTab) {
      case 'home':
        return (
          <motion.div
            key="home"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          >
            <HomeView setActiveTab={setActiveTab} setSelectedProjectId={setSelectedProjectId} />
          </motion.div>
        );
      case 'services':
        return (
          <motion.div
            key="services"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          >
            <ServicesView setActiveTab={setActiveTab} />
          </motion.div>
        );
      case 'projects':
        return (
          <motion.div
            key="projects"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          >
            <ProjectsView selectedProjectId={selectedProjectId} setSelectedProjectId={setSelectedProjectId} setActiveTab={setActiveTab} />
          </motion.div>
        );
      case 'contact':
        return (
          <motion.div
            key="contact"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          >
            <ContactView />
          </motion.div>
        );
      default:
        return null;
    }
  };

  return (
    <>
      <AnimatePresence mode="wait">
        {loading ? (
          /* High-end loading animation */
          <motion.div
            key="global-loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-100 bg-primary-dark flex flex-col justify-center items-center text-white"
            id="global-portal-loader"
          >
            {/* Ambient background glow */}
            <div className="absolute w-80 h-80 bg-accent-orange/10 rounded-full blur-3xl pointer-events-none animate-pulse"></div>

            <div className="relative flex flex-col items-center space-y-6">
              {/* Spinner & Emblem */}
              <div className="relative w-24 h-24 flex items-center justify-center">
                <div className="absolute inset-0 rounded-full border-4 border-white/5 border-t-accent-orange animate-spin duration-1000"></div>
                <Logo className="w-16 h-16 relative z-10" />
              </div>
              <div className="flex flex-col items-center space-y-1">
                <h2 className="font-extrabold text-sm sm:text-base tracking-widest text-white uppercase leading-none">
                  SS ENTERPRISES
                </h2>
                <p className="text-accent-orange font-bold text-[10px] tracking-widest uppercase">
                  & TECHNOLOGY
                </p>
              </div>
              
              {/* Compliance note */}
              <div className="flex items-center space-x-1.5 text-slate-500 text-[10px] uppercase font-bold tracking-wider pt-6">
                <ShieldCheck className="w-4.5 h-4.5 text-accent-orange/80" />
                <span>GeM Certified Sourcing Grid</span>
              </div>
            </div>
          </motion.div>
        ) : (
          /* Main Dashboard layout */
          <motion.div
            key="main-portal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="min-h-screen bg-slate-50 font-sans text-slate-800 antialiased"
            id="root-portal-layout"
          >
            {/* Sticky Navigation */}
            <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

            {/* Rendered Views */}
            <main className="relative z-10" id="main-route-canvas">
              <AnimatePresence mode="wait">
                {renderActiveView()}
              </AnimatePresence>
            </main>

            {/* Custom Footer + Floating Widgets */}
            <Footer setActiveTab={setActiveTab} />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

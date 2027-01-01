import { useState, useEffect } from 'react';
import Loader from './components/Loader';
import ContactNavbar from './components/contactNav';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Team from './components/Team';
import ThemeSong from './components/theamSong';
import Membership from './components/Membership';
import Services from './components/Services';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import HistoryPage from './components/HistoryPage';
import { DataProvider } from './context/DataContext';
import './styles/App.css';

function MainApp() {
  const [currentPage, setCurrentPage] = useState(() =>
    window.location.hash.toLowerCase() === '#history' ? 'history' : 'home',
  );

  const checkRoute = () => {
    const hash = window.location.hash.toLowerCase();
    if (hash === '#history') {
      setCurrentPage('history');
    } else {
      setCurrentPage('home');
    }
  };

  useEffect(() => {
    window.addEventListener('hashchange', checkRoute);
    window.addEventListener('popstate', checkRoute);
    return () => {
      window.removeEventListener('hashchange', checkRoute);
      window.removeEventListener('popstate', checkRoute);
    };
  }, []);

  const handleNavigate = (page, href) => {
    if (page === 'history' || href === '#history') {
      window.history.pushState({}, '', '/#history');
      window.location.hash = '#history';
      setCurrentPage('history');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      window.history.pushState({}, '', href || '/');
      window.location.hash = href || '#home';
      setCurrentPage('home');
      if (href) {
        setTimeout(() => {
          const targetId = href.startsWith('#') ? href.substring(1) : href;
          const el = document.getElementById(targetId);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  return (
    <div className="app">
      <Loader />
      <ContactNavbar />
      <Navbar currentPage={currentPage} onNavigate={handleNavigate} />
      <main>
        {currentPage === 'history' ? (
          <HistoryPage onNavigate={handleNavigate} />
        ) : (
          <>
            <Hero />
            <About />
            <Services />
            <Team />
            <ThemeSong />
            <Membership />
            <Projects />
            <Contact />
          </>
        )}
      </main>
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}

function App() {
  return (
    <DataProvider>
      <MainApp />
    </DataProvider>
  );
}

export default App;

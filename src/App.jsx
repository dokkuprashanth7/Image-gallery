import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { GoogleOAuthProvider } from '@react-oauth/google';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Gallery from './pages/Gallery';
import Search from './pages/Search';
import ImageDetails from './pages/ImageDetails';
import Login from './pages/Login';
import './App.css';

const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID;

// Component to scroll to top on every navigation
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

function App() {
  const [user, setUser] = useState(null);

  const handleLogin = (userData) => {
    setUser(userData);
  };

  const handleLogout = () => {
    setUser(null);
  };

  return (
    <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
      <BrowserRouter>
        <ScrollToTop />
        <div className="app-frame">
          <Navbar user={user} onLogout={handleLogout} />
          <main className="main-content">
            <Routes>
              <Route path="/" element={user ? <Home /> : <Login onLogin={handleLogin} />} />
              <Route path="/home" element={<Home />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/search" element={<Search />} />
              <Route path="/image/:id" element={<ImageDetails />} />
              <Route path="/login" element={<Login onLogin={handleLogin} />} />
            </Routes>
          </main>
          <footer className="footer">
            <p>&copy; 2026 PixelView. Built for creators.</p>
          </footer>
        </div>
      </BrowserRouter>
    </GoogleOAuthProvider>
  );
}

export default App;



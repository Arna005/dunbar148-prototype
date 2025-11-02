import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import '../css/Header.css';


const Header: React.FC = () => {
  const location = useLocation();


  return (
    <header className="header" role="banner">
      <div className="header-content">
        {/* Logo/Brand */}
        <div className="logo">
          <Link to="/" aria-label="Dunbar148 Home">
            <img 
              src="/Dunbar148-logo.png" 
              alt="Dunbar148" 
              className="logo-image"
            />
          </Link>
        </div>

        {/* Main Navigation */}
        <nav className="navigation" role="navigation" aria-label="Main navigation">
          <Link 
            to="/" 
            className={location.pathname === '/' ? 'nav-link active' : 'nav-link'}
            aria-current={location.pathname === '/' ? 'page' : undefined}
          >
            Hjem
          </Link>
          <Link 
            to="/groups" 
            className={location.pathname === '/groups' ? 'nav-link active' : 'nav-link'}
            aria-current={location.pathname === '/groups' ? 'page' : undefined}
          >
            Grupper
          </Link>
          <Link 
            to="/profile" 
            className={location.pathname === '/profile' ? 'nav-link active' : 'nav-link'}
            aria-current={location.pathname === '/profile' ? 'page' : undefined}
          >
            Profil
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
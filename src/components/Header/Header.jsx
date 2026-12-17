import { useState } from 'react';
import { Link } from 'react-router-dom';
import './Header.css';
import Navigation from '../Navigation/Navigation';

function Header({ theme, isLoggedIn, onSignInClick, onSignOut }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  const handleSignInClick = () => {
    closeMenu();
    onSignInClick();
  };

  const handleSignOut = () => {
    closeMenu();
    onSignOut();
  };

  return (
    <header
      className={`header header_theme_${theme} ${isMenuOpen ? 'header_menu-opened' : ''}`}
    >
      <div className="header__bar">
        <Link to="/" className="header__logo" onClick={closeMenu}>
          NewsExplorer
        </Link>
        <button
          type="button"
          className={`header__menu-button ${isMenuOpen ? 'header__menu-button_opened' : ''}`}
          aria-label={isMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen((prev) => !prev)}
        />
      </div>
      <Navigation
        theme={theme}
        isLoggedIn={isLoggedIn}
        isMenuOpen={isMenuOpen}
        onLinkClick={closeMenu}
        onSignInClick={handleSignInClick}
        onSignOut={handleSignOut}
      />
      {isMenuOpen && <div className="header__overlay" onClick={closeMenu} />}
    </header>
  );
}

export default Header;

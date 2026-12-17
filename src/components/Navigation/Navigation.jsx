import { useContext } from 'react';
import { NavLink } from 'react-router-dom';
import './Navigation.css';
import CurrentUserContext from '../../contexts/CurrentUserContext';
import logoutWhite from '../../images/logout-white.svg';
import logoutBlack from '../../images/logout-black.svg';

function getLinkClass({ isActive }) {
  return `navigation__link ${isActive ? 'navigation__link_active' : ''}`;
}

function Navigation({ theme, isLoggedIn, isMenuOpen, onLinkClick, onSignInClick, onSignOut }) {
  const currentUser = useContext(CurrentUserContext);
  // En el menú móvil el fondo de la versión oscura es negro, así que el icono va en blanco.
  const logoutIcon = theme === 'dark' ? logoutWhite : logoutBlack;

  return (
    <nav
      className={`navigation navigation_theme_${theme} ${isMenuOpen ? 'navigation_opened' : ''}`}
    >
      <ul className="navigation__list">
        <li className="navigation__item">
          <NavLink to="/" end className={getLinkClass} onClick={onLinkClick}>
            Inicio
          </NavLink>
        </li>
        {isLoggedIn && (
          <li className="navigation__item">
            <NavLink to="/saved-news" className={getLinkClass} onClick={onLinkClick}>
              Artículos guardados
            </NavLink>
          </li>
        )}
      </ul>
      {isLoggedIn ? (
        <button type="button" className="navigation__button" onClick={onSignOut}>
          <span className="navigation__user">{currentUser?.name}</span>
          <img className="navigation__logout-icon" src={logoutIcon} alt="Cerrar sesión" />
        </button>
      ) : (
        <button type="button" className="navigation__button" onClick={onSignInClick}>
          Iniciar sesión
        </button>
      )}
    </nav>
  );
}

export default Navigation;

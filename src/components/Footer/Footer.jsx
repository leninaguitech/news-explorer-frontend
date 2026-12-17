import { Link } from 'react-router-dom';
import './Footer.css';
import githubIcon from '../../images/github.svg';
import { AUTHOR_GITHUB_URL, NEWS_API_URL, TRIPLETEN_URL } from '../../utils/constants';

const CURRENT_YEAR = new Date().getFullYear();

function Footer() {
  return (
    <footer className="footer">
      <p className="footer__copyright">
        © {CURRENT_YEAR} Supersite, con la tecnología de{' '}
        <a className="footer__inline-link" href={NEWS_API_URL} target="_blank" rel="noopener noreferrer">
          News API
        </a>
      </p>
      <nav className="footer__nav">
        <ul className="footer__links">
          <li className="footer__item">
            <Link className="footer__link" to="/">
              Inicio
            </Link>
          </li>
          <li className="footer__item">
            <a className="footer__link" href={TRIPLETEN_URL} target="_blank" rel="noopener noreferrer">
              TripleTen
            </a>
          </li>
        </ul>
        <ul className="footer__socials">
          <li className="footer__item">
            <a className="footer__social" href={AUTHOR_GITHUB_URL} target="_blank" rel="noopener noreferrer">
              <img className="footer__icon" src={githubIcon} alt="GitHub" />
            </a>
          </li>
        </ul>
      </nav>
    </footer>
  );
}

export default Footer;

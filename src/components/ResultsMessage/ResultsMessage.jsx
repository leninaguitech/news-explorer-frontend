import './ResultsMessage.css';
import notFoundIcon from '../../images/not-found.svg';

// Mensaje reutilizable: "No se ha encontrado nada", errores de la API o lista vacía.
function ResultsMessage({ title, text, withIcon = false }) {
  return (
    <div className="results-message">
      {withIcon && <img className="results-message__icon" src={notFoundIcon} alt="" />}
      {title && <h2 className="results-message__title">{title}</h2>}
      <p className="results-message__text">{text}</p>
    </div>
  );
}

export default ResultsMessage;

import { useContext } from 'react';
import './SavedNewsHeader.css';
import CurrentUserContext from '../../contexts/CurrentUserContext';

// Palabras clave ordenadas de la más usada a la menos usada.
function getKeywords(articles) {
  const counts = articles.reduce((acc, { keyword }) => {
    if (keyword) {
      acc[keyword] = (acc[keyword] ?? 0) + 1;
    }
    return acc;
  }, {});
  return Object.keys(counts).sort((a, b) => counts[b] - counts[a]);
}

function getCountText(count) {
  if (count === 1) {
    return 'tienes 1 artículo guardado';
  }
  return `tienes ${count} artículos guardados`;
}

function SavedNewsHeader({ articles }) {
  const currentUser = useContext(CurrentUserContext);
  const keywords = getKeywords(articles);
  const shown = keywords.length > 3 ? keywords.slice(0, 2) : keywords;
  const rest = keywords.length - shown.length;

  return (
    <section className="saved-news-header">
      <p className="saved-news-header__label">Artículos guardados</p>
      <h1 className="saved-news-header__title">
        {currentUser?.name}, {getCountText(articles.length)}
      </h1>
      {keywords.length > 0 && (
        <p className="saved-news-header__keywords">
          Por palabras clave:{' '}
          <span className="saved-news-header__accent">{shown.join(', ')}</span>
          {rest > 0 && (
            <>
              {' '}y <span className="saved-news-header__accent">{rest} más</span>
            </>
          )}
        </p>
      )}
    </section>
  );
}

export default SavedNewsHeader;

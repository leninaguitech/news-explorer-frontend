import './SearchResults.css';
import Preloader from '../Preloader/Preloader';
import ResultsMessage from '../ResultsMessage/ResultsMessage';
import NewsCardList from '../NewsCardList/NewsCardList';
import { MESSAGES } from '../../utils/constants';

// El bloque de resultados solo aparece después de la primera búsqueda.
function SearchResults({ status, articles, savedArticles, isLoggedIn, onSaveToggle }) {
  if (status === 'idle') {
    return null;
  }

  return (
    <section className="search-results" aria-live="polite">
      {status === 'loading' && <Preloader />}
      {status === 'empty' && (
        <ResultsMessage
          withIcon
          title={MESSAGES.NOTHING_FOUND_TITLE}
          text={MESSAGES.NOTHING_FOUND_TEXT}
        />
      )}
      {status === 'error' && <ResultsMessage text={MESSAGES.REQUEST_ERROR} />}
      {status === 'success' && (
        <>
          <h2 className="search-results__title">Resultados de la búsqueda</h2>
          <NewsCardList
            cards={articles}
            savedArticles={savedArticles}
            isLoggedIn={isLoggedIn}
            onCardAction={onSaveToggle}
          />
        </>
      )}
    </section>
  );
}

export default SearchResults;

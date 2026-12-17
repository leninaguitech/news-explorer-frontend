import './SavedNews.css';
import SavedNewsHeader from '../SavedNewsHeader/SavedNewsHeader';
import NewsCardList from '../NewsCardList/NewsCardList';
import ResultsMessage from '../ResultsMessage/ResultsMessage';
import { MESSAGES } from '../../utils/constants';

function SavedNews({ articles, onDelete }) {
  return (
    <main className="saved-news">
      <SavedNewsHeader articles={articles} />
      <section className="saved-news__cards">
        {articles.length > 0 ? (
          <NewsCardList cards={articles} isLoggedIn isSavedPage onCardAction={onDelete} />
        ) : (
          <ResultsMessage text={MESSAGES.NO_SAVED_ARTICLES} />
        )}
      </section>
    </main>
  );
}

export default SavedNews;

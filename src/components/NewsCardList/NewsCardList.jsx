import { useState } from 'react';
import './NewsCardList.css';
import NewsCard from '../NewsCard/NewsCard';
import { CARDS_PER_PAGE } from '../../utils/constants';

// Muestra las tarjetas de tres en tres en la página principal
// y todas a la vez en "Artículos guardados".
function NewsCardList({ cards, savedArticles = [], isLoggedIn, isSavedPage = false, onCardAction }) {
  const [visibleCount, setVisibleCount] = useState(CARDS_PER_PAGE);
  const [prevCards, setPrevCards] = useState(cards);

  // Con una búsqueda nueva se vuelve a empezar por las tres primeras tarjetas.
  if (cards !== prevCards) {
    setPrevCards(cards);
    setVisibleCount(CARDS_PER_PAGE);
  }

  const visibleCards = isSavedPage ? cards : cards.slice(0, visibleCount);
  const hasMore = !isSavedPage && visibleCount < cards.length;

  return (
    <div className="news-card-list">
      <ul className="news-card-list__items">
        {visibleCards.map((card) => (
          <li className="news-card-list__item" key={card._id ?? card.link}>
            <NewsCard
              card={card}
              isLoggedIn={isLoggedIn}
              isSaved={savedArticles.some((item) => item.link === card.link)}
              isSavedPage={isSavedPage}
              onAction={onCardAction}
            />
          </li>
        ))}
      </ul>
      {hasMore && (
        <button
          type="button"
          className="news-card-list__more"
          onClick={() => setVisibleCount((prev) => prev + CARDS_PER_PAGE)}
        >
          Mostrar más
        </button>
      )}
    </div>
  );
}

export default NewsCardList;

import { useState } from 'react';
import './NewsCard.css';
import formatDate from '../../utils/formatDate';
import { MESSAGES } from '../../utils/constants';
import imagePlaceholder from '../../images/image-placeholder.svg';

function NewsCard({ card, isLoggedIn, isSaved, isSavedPage, onAction }) {
  const [imageFailed, setImageFailed] = useState(false);
  const imageSrc = card.image && !imageFailed ? card.image : imagePlaceholder;

  let buttonModifier = 'news-card__action_type_save';
  let tooltip = '';
  let label = isSaved ? 'Quitar de guardados' : 'Guardar artículo';

  if (isSavedPage) {
    buttonModifier = 'news-card__action_type_delete';
    tooltip = MESSAGES.REMOVE_FROM_SAVED;
    label = MESSAGES.REMOVE_FROM_SAVED;
  } else if (!isLoggedIn) {
    buttonModifier = 'news-card__action_type_inactive';
    tooltip = MESSAGES.SIGN_IN_TO_SAVE;
    label = MESSAGES.SIGN_IN_TO_SAVE;
  } else if (isSaved) {
    buttonModifier = 'news-card__action_type_saved';
  }

  return (
    <article className="news-card">
      {isSavedPage && card.keyword && <p className="news-card__keyword">{card.keyword}</p>}
      <button
        type="button"
        className={`news-card__action ${buttonModifier}`}
        aria-label={label}
        onClick={() => onAction(card)}
      >
        {tooltip && <span className="news-card__tooltip">{tooltip}</span>}
      </button>
      <a className="news-card__link" href={card.link} target="_blank" rel="noopener noreferrer">
        <img
          className="news-card__image"
          src={imageSrc}
          alt={card.title}
          loading="lazy"
          onError={() => setImageFailed(true)}
        />
        <div className="news-card__content">
          <time className="news-card__date" dateTime={card.date}>
            {formatDate(card.date)}
          </time>
          <h3 className="news-card__title">{card.title}</h3>
          <p className="news-card__text">{card.text}</p>
          <p className="news-card__source">{card.source}</p>
        </div>
      </a>
    </article>
  );
}

export default NewsCard;

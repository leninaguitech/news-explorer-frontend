import { useState } from 'react';
import './SearchForm.css';
import { MESSAGES } from '../../utils/constants';

function SearchForm({ initialKeyword, onSearch }) {
  const [value, setValue] = useState(initialKeyword);
  const [error, setError] = useState('');
  const [prevInitial, setPrevInitial] = useState(initialKeyword);

  // Si App recupera la búsqueda anterior de localStorage, el campo la muestra.
  if (initialKeyword !== prevInitial) {
    setPrevInitial(initialKeyword);
    setValue(initialKeyword);
  }

  const handleChange = (evt) => {
    setValue(evt.target.value);
    setError('');
  };

  const handleSubmit = (evt) => {
    evt.preventDefault();
    const keyword = value.trim();
    if (!keyword) {
      setError(MESSAGES.EMPTY_KEYWORD);
      return;
    }
    onSearch(keyword);
  };

  return (
    <form className="search-form" onSubmit={handleSubmit} noValidate>
      <div className="search-form__field">
        <input
          className={`search-form__input ${error ? 'search-form__input_type_error' : ''}`}
          type="text"
          name="keyword"
          placeholder="Introduce un tema"
          aria-label="Tema de búsqueda"
          value={value}
          onChange={handleChange}
          required
        />
        <button className="search-form__button" type="submit">
          Buscar
        </button>
      </div>
      <span className="search-form__error" role="alert">
        {error}
      </span>
    </form>
  );
}

export default SearchForm;

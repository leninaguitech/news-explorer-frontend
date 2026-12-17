import { useCallback, useEffect, useState } from 'react';
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import './App.css';
import Header from '../Header/Header';
import Main from '../Main/Main';
import SavedNews from '../SavedNews/SavedNews';
import Footer from '../Footer/Footer';
import LoginPopup from '../LoginPopup/LoginPopup';
import RegisterPopup from '../RegisterPopup/RegisterPopup';
import SuccessPopup from '../SuccessPopup/SuccessPopup';
import ProtectedRoute from '../ProtectedRoute/ProtectedRoute';
import CurrentUserContext from '../../contexts/CurrentUserContext';
import { getNews, normalizeArticles } from '../../utils/NewsApi';
import * as auth from '../../utils/auth';
import * as mainApi from '../../utils/MainApi';
import { readStorage, removeStorage, writeStorage } from '../../utils/storage';
import { STORAGE_KEYS } from '../../utils/constants';

// Estados posibles del bloque de resultados.
const SEARCH_STATUS = {
  IDLE: 'idle',
  LOADING: 'loading',
  SUCCESS: 'success',
  EMPTY: 'empty',
  ERROR: 'error',
};

// Última búsqueda guardada en localStorage (o una vacía si no la hay).
function getStoredSearch() {
  const stored = readStorage(STORAGE_KEYS.SEARCH, null);
  if (stored && typeof stored.keyword === 'string' && Array.isArray(stored.articles)) {
    return stored;
  }
  return { keyword: '', articles: [] };
}

function getSearchStatus(search) {
  if (!search.keyword) {
    return SEARCH_STATUS.IDLE;
  }
  return search.articles.length > 0 ? SEARCH_STATUS.SUCCESS : SEARCH_STATUS.EMPTY;
}

const POPUPS = {
  NONE: '',
  LOGIN: 'login',
  REGISTER: 'register',
  SUCCESS: 'success',
};

function App() {
  const location = useLocation();
  const navigate = useNavigate();
  const isHomePage = location.pathname === '/';

  // Al montar App se lee localStorage una sola vez: la última búsqueda y el token de la sesión.
  const [storedSearch] = useState(getStoredSearch);
  const [storedToken] = useState(() => readStorage(STORAGE_KEYS.TOKEN, null));

  const [currentUser, setCurrentUser] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  // Sin token no hay nada que comprobar.
  const [isAuthChecked, setIsAuthChecked] = useState(!storedToken);

  const [articles, setArticles] = useState(storedSearch.articles);
  const [keyword, setKeyword] = useState(storedSearch.keyword);
  const [searchStatus, setSearchStatus] = useState(() => getSearchStatus(storedSearch));
  const [savedArticles, setSavedArticles] = useState([]);

  const [activePopup, setActivePopup] = useState(POPUPS.NONE);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [popupError, setPopupError] = useState('');

  // Si había una sesión guardada, se comprueba el token y se cargan los artículos guardados.
  useEffect(() => {
    if (!storedToken) {
      return;
    }
    auth
      .checkToken(storedToken)
      .then((user) => {
        setCurrentUser(user);
        setIsLoggedIn(true);
        return mainApi.getSavedArticles(storedToken);
      })
      .then(setSavedArticles)
      .finally(() => setIsAuthChecked(true))
      .catch(() => removeStorage(STORAGE_KEYS.TOKEN));
  }, [storedToken]);

  const closePopup = useCallback(() => {
    setActivePopup(POPUPS.NONE);
    setPopupError('');
  }, []);

  const openPopup = useCallback((name) => {
    setPopupError('');
    setActivePopup(name);
  }, []);

  const openLoginPopup = useCallback(() => openPopup(POPUPS.LOGIN), [openPopup]);

  const handleSearch = (newKeyword) => {
    setKeyword(newKeyword);
    setSearchStatus(SEARCH_STATUS.LOADING);
    getNews(newKeyword)
      .then((data) => {
        const found = normalizeArticles(data.articles ?? []);
        setArticles(found);
        setSearchStatus(found.length > 0 ? SEARCH_STATUS.SUCCESS : SEARCH_STATUS.EMPTY);
        writeStorage(STORAGE_KEYS.SEARCH, { keyword: newKeyword, articles: found });
      })
      .catch(() => {
        setArticles([]);
        setSearchStatus(SEARCH_STATUS.ERROR);
      });
  };

  const handleLogin = ({ email, password }) => {
    setIsSubmitting(true);
    setPopupError('');
    auth
      .authorize({ email, password })
      .then(({ token }) => {
        writeStorage(STORAGE_KEYS.TOKEN, token);
        return Promise.all([auth.checkToken(token), mainApi.getSavedArticles(token)]);
      })
      .then(([user, saved]) => {
        setCurrentUser(user);
        setSavedArticles(saved);
        setIsLoggedIn(true);
        closePopup();
      })
      .finally(() => setIsSubmitting(false))
      .catch((err) => setPopupError(err.message));
  };

  const handleRegister = ({ email, password, name }) => {
    setIsSubmitting(true);
    setPopupError('');
    auth
      .register({ email, password, name })
      .then(() => openPopup(POPUPS.SUCCESS))
      .finally(() => setIsSubmitting(false))
      .catch((err) => setPopupError(err.message));
  };

  const handleSignOut = () => {
    navigate('/');
    removeStorage(STORAGE_KEYS.TOKEN);
    setIsLoggedIn(false);
    setCurrentUser(null);
    setSavedArticles([]);
  };

  // Guardar un artículo (icono sin relleno) o borrarlo (icono azul).
  const handleSaveToggle = (article) => {
    if (!isLoggedIn) {
      openLoginPopup();
      return;
    }
    const token = currentUser._id;
    const saved = savedArticles.find((item) => item.link === article.link);
    if (saved) {
      mainApi
        .deleteArticle(token, saved._id)
        .then(() => {
          setSavedArticles((prev) => prev.filter((item) => item._id !== saved._id));
        })
        .catch(console.error);
    } else {
      mainApi
        .saveArticle(token, { ...article, keyword })
        .then((newArticle) => setSavedArticles((prev) => [newArticle, ...prev]))
        .catch(console.error);
    }
  };

  const handleDeleteSaved = (article) => {
    mainApi
      .deleteArticle(currentUser._id, article._id)
      .then(() => {
        setSavedArticles((prev) => prev.filter((item) => item._id !== article._id));
      })
      .catch(console.error);
  };

  return (
    <CurrentUserContext.Provider value={currentUser}>
      <div className="app">
        <Header
          theme={isHomePage ? 'dark' : 'light'}
          isLoggedIn={isLoggedIn}
          onSignInClick={openLoginPopup}
          onSignOut={handleSignOut}
        />
        <Routes>
          <Route
            path="/"
            element={
              <Main
                keyword={keyword}
                articles={articles}
                searchStatus={searchStatus}
                savedArticles={savedArticles}
                isLoggedIn={isLoggedIn}
                onSearch={handleSearch}
                onSaveToggle={handleSaveToggle}
              />
            }
          />
          <Route
            path="/saved-news"
            element={
              <ProtectedRoute
                isLoggedIn={isLoggedIn}
                isAuthChecked={isAuthChecked}
              >
                <SavedNews articles={savedArticles} onDelete={handleDeleteSaved} />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <Footer />

        <LoginPopup
          isOpen={activePopup === POPUPS.LOGIN}
          isSubmitting={isSubmitting}
          serverError={popupError}
          onClose={closePopup}
          onSubmit={handleLogin}
          onSwitch={() => openPopup(POPUPS.REGISTER)}
        />
        <RegisterPopup
          isOpen={activePopup === POPUPS.REGISTER}
          isSubmitting={isSubmitting}
          serverError={popupError}
          onClose={closePopup}
          onSubmit={handleRegister}
          onSwitch={openLoginPopup}
        />
        <SuccessPopup
          isOpen={activePopup === POPUPS.SUCCESS}
          onClose={closePopup}
          onSignInClick={openLoginPopup}
        />
      </div>
    </CurrentUserContext.Provider>
  );
}

export default App;

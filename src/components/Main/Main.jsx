import './Main.css';
import SearchForm from '../SearchForm/SearchForm';
import SearchResults from '../SearchResults/SearchResults';
import About from '../About/About';

function Main({
  keyword,
  articles,
  searchStatus,
  savedArticles,
  isLoggedIn,
  onSearch,
  onSaveToggle,
}) {
  return (
    <main className="main">
      <section className="main__hero">
        <div className="main__hero-content">
          <h1 className="main__title">¿Qué está pasando en el mundo?</h1>
          <p className="main__subtitle">
            Encuentra las últimas noticias sobre cualquier tema y guárdalas en tu cuenta personal.
          </p>
          <SearchForm initialKeyword={keyword} onSearch={onSearch} />
        </div>
      </section>
      <SearchResults
        status={searchStatus}
        articles={articles}
        savedArticles={savedArticles}
        isLoggedIn={isLoggedIn}
        onSaveToggle={onSaveToggle}
      />
      <About />
    </main>
  );
}

export default Main;

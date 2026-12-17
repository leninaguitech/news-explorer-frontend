import './Preloader.css';

function Preloader() {
  return (
    <div className="preloader" role="status">
      <i className="preloader__circle" />
      <p className="preloader__text">Buscando noticias...</p>
    </div>
  );
}

export default Preloader;

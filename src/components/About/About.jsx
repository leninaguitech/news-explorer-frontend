import './About.css';
import authorPhoto from '../../images/author.jpg';

function About() {
  return (
    <section className="about">
      <img className="about__photo" src={authorPhoto} alt="Foto del autor del proyecto" />
      <div className="about__info">
        <h2 className="about__title">Acerca del autor</h2>
        <p className="about__text">
          Me dedico al desarrollo web y construyo aplicaciones completas, desde la interfaz hasta el
          servidor. Trabajo con HTML, CSS, JavaScript, React, Node.js, Express y MongoDB, y uso Git y
          GitHub para organizar el código.
        </p>
        <p className="about__text">
          Me formé en el programa de desarrollo web de TripleTen, donde creé proyectos con diseño
          adaptable, autenticación de usuarios y conexión con APIs externas. News Explorer reúne lo
          aprendido: busca noticias con News API y permite guardar los artículos favoritos.
        </p>
      </div>
    </section>
  );
}

export default About;

import { projets } from '../data/portfolio.js'

export default function Projets() {
  return (
    <section id="projets">
      <h2>Projets</h2>
      {projets.map((projet) => (
        <article key={projet.nom}>
          <h3>{projet.nom}</h3>
          <small>{projet.techno}</small>
          <p>{projet.texte}</p>
        </article>
      ))}
    </section>
  )
}
import { competences } from '../data/portfolio.js'

export default function Competences() {
  return (
    <section>
      <h2>Compétences</h2>
      <ul>
        {competences.map((c) => (
          <li key={c.domaine}>
            <strong>{c.domaine}</strong> : {c.outils}
          </li>
        ))}
      </ul>
    </section>
  )
}
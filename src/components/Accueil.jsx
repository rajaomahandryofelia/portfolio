import { profil } from '../data/portfolio.js'

export default function Accueil() {
  return (
    <header>
      <h1>{profil.nom}</h1>
      <p>{profil.titre}</p>
      <p>{profil.intro}</p>
      <a href="#projets">Voir mes projets</a>
    </header>
  )
}
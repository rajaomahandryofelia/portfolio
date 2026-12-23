import { useEffect, useState } from 'react'
import { profil, projets, competences } from './data/portfolio.js'

// Fait apparaître les blocs .reveal au défilement
function useReveal() {
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('vu')),
      { threshold: 0.15 },
    )
    document.querySelectorAll('.reveal').forEach((el) => obs.observe(el))
    return () => obs.disconnect()
  }, [])
}

// Héro : la loupe révèle l'envers du décor (curseur ou doigt)
function Hero() {
  const [on, setOn] = useState(false)
  const bouger = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--x', `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty('--y', `${e.clientY - r.top}px`)
    setOn(true)
  }
  return (
    <header className={on ? 'hero actif' : 'hero'} onPointerMove={bouger} onPointerDown={bouger} onPointerLeave={() => setOn(false)}>
      <div className="couche">
        <h1>{profil.nom}</h1>
        <p className="titre">{profil.titre}</p>
        <p className="aide">Passez sur la page pour voir l’envers du décor.</p>
      </div>
      <div className="couche envers" aria-hidden="true">
        <h1>{profil.nom}</h1>
        <pre>{`GET /api/developpeuse/
200 OK
{
  "backend": "Django REST Framework",
  "frontend": "React + Vite",
  "mobile": "Flutter"
}`}</pre>
      </div>
    </header>
  )
}

function Projets() {
  const [actif, setActif] = useState(0)
  const p = projets[actif]
  return (
    <section id="projets" className="reveal">
      <h2>Projets</h2>
      <div className="vitrine">
        <div className="liste">
          {projets.map((projet, i) => (
            <button key={projet.nom} aria-pressed={i === actif} onClick={() => setActif(i)} onMouseEnter={() => setActif(i)}>
              {projet.nom}
            </button>
          ))}
        </div>
        <article key={p.nom} aria-live="polite">
          <span className="initiale" aria-hidden="true">{p.nom[0]}</span>
          <h3>{p.nom}</h3>
          <p>{p.texte}</p>
          <ul className="tags">
            {p.techno.split(',').map((t) => <li key={t}>{t.trim()}</li>)}
          </ul>
        </article>
      </div>
    </section>
  )
}

export default function App() {
  const [copie, setCopie] = useState(false)
  useReveal()

  const copier = async () => {
    try {
      await navigator.clipboard.writeText(profil.email)
      setCopie(true)
      setTimeout(() => setCopie(false), 2200)
    } catch {
      window.location.href = `mailto:${profil.email}`
    }
  }

  return (
    <>
      <div className="progression" />
      <nav>
        <a href="#top">{profil.nom}</a>
        <div>
          <a href="#projets">Projets</a>
          <a href="#competences">Compétences</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>
      <main id="top">
        <Hero />
        <p className="intro reveal">{profil.intro}</p>
        <Projets />
        <section id="competences" className="reveal">
          <h2>Compétences</h2>
          {competences.map((c) => (
            <div className="rang" key={c.domaine}>
              <h3>{c.domaine}</h3>
              <p>{c.outils}</p>
            </div>
          ))}
        </section>
        <footer id="contact" className="reveal">
          <h2>Travaillons ensemble.</h2>
          <button className="cta" onClick={copier}>{copie ? '✓ E-mail copié' : 'Copier mon e-mail'}</button>
          <a href={profil.github} target="_blank" rel="noreferrer">Voir mon GitHub</a>
          <p>{profil.email}</p>
        </footer>
      </main>
    </>
  )
}
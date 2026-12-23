import { profil } from '../data/portfolio.js'

export default function Contact() {
  return (
    <footer id="contact">
      <h2>Contact</h2>
      <p><a href={`mailto:${profil.email}`}>{profil.email}</a></p>
      <p><a href={profil.github} target="_blank" rel="noreferrer">GitHub</a></p>
    </footer>
  )
}
import { Link } from 'react-router-dom'
import './App.css'

export default function DetGode() {
  return (
    <div className="page">
      <section className="content-section">
        <Link to="/" className="back-link">&larr; Tilbage</Link>
        <h2 className="section-title">Det gode ved gaming</h2>
        <p className="section-text">
          Denne side er under opbygning. Her vil du snart kunne læse om de
          positive effekter af gaming — bedre reflekser, samarbejde og
          fællesskab.
        </p>
      </section>
    </div>
  )
}

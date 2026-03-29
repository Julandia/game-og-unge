import { Link } from 'react-router-dom'
import './App.css'

export default function Forebyggelse() {
  return (
    <div className="page">
      <section className="content-section">
        <Link to="/" className="back-link">&larr; Tilbage</Link>
        <h2 className="section-title">Forebyggelse</h2>
        <p className="section-text">
          Denne side er under opbygning. Her vil du snart kunne læse om hvordan
          man forebygger spilafhængighed hos børn og unge.
        </p>
      </section>
    </div>
  )
}

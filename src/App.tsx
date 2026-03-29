import { Link } from 'react-router-dom'
import esportsHero from './assets/esports-hero.jpg'
import dgiLogo from './assets/dgi-logo.png'
import gamingController from './assets/gaming-controller.jpg'
import './App.css'

function App() {
  return (
    <div className="page">
      {/* Hero Section */}
      <section className="hero">
        <img className="hero-bg" src={esportsHero} alt="Esports players" />
        <div className="hero-overlay" />
        <div className="hero-content">
          <img className="dgi-logo" src={dgiLogo} alt="DGI logo" />
          <h1 className="hero-title">gaming og unge</h1>
          <p className="hero-text">
            Gaming har bragt stor bekymring hos forældre, om at deres børn bliver
            afhængige af gaming. Men det har faktisk også har en positiv effekt og
            styrke fælleskabet, mellem unge og børn.
          </p>
        </div>
      </section>

      {/* Addiction Section */}
      <section className="content-section">
        <h2 className="section-title">spil og afhængelighed</h2>
        <p className="section-text">
          Siden gaming er blevet populært blandt unge, har deres forældre, måske
          heriblandt jer hvis i har børn, været bekymrende at jeres børn ikke laver
          andet end at spille og ender med at bliver afhængelige. Det er et reelt
          problem i følge forskning, og mage kilder.
        </p>

        <blockquote className="quote">
          <p>
            "Når man lider af spilafhængighed betyder det, at man prioriterer
            computerspil eller spil i virkeligheden så højt, at det har skadelige
            konsekvenser."
          </p>
        </blockquote>

        <p className="section-text">
          Men der er også gode ting ved gaming, det kan øge barnets evne til at
          tænke og give bedre reflekser. Gaming kan også styrke fælleskab og
          samarbejde mellem unge. Derfor er vores mål, at informere jer om det gode
          ved gaming, og at forbedre jeres forståelse for jeres børn, og spil. og
          hvordan man sørger for, at børn oug unge ikke bliver for afhængige af
          gaming.
        </p>
      </section>

      {/* Navigation Boxes */}
      <section className="nav-boxes">
        <Link to="/det-gode" className="nav-box nav-box--with-image">
          <img src={gamingController} alt="Gaming controller" />
          <h3>Det gode ved gaming <span className="arrow">&rarr;</span></h3>
          <p>Læs om de positive sider af gaming</p>
        </Link>
        <Link to="/forebyggelse" className="nav-box">
          <h3>Forebyggelse <span className="arrow">&rarr;</span></h3>
          <p>Sådan undgår du afhængighed</p>
        </Link>
      </section>
    </div>
  )
}

export default App

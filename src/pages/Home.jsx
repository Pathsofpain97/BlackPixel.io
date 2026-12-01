
import { Link } from 'react-router'
import {ArrowUpRight,Sparkles,Shapes,WandSparkles,Play,Circle,Triangle,MoveUpRight,} from 'lucide-react'

import Header from '../components/Header.jsx'
import { useLanguage } from '../components/LanguageContext.jsx'
import '../styles/home.css'

function CreativeArtwork({ title }) {
  return (
    <div className="artwork artwork-creative">
      <div className="artwork-glow" />
      <div className="artwork-shape shape-one" />
      <div className="artwork-shape shape-two" />
      <div className="artwork-shape shape-three" />
      <div className="artwork-circle" />
      <div className="artwork-small-square" />

      <div className="artwork-floating floating-top">
        <Circle size={17} />
      </div>
      <div className="artwork-floating floating-bottom">
        <Triangle size={19} />
      </div>

      <div className="artwork-caption">
        <span>01 / CREATIVE STUDIO</span>
        <strong>{title}</strong>
      </div>
    </div>
  )
}

function MotionArtwork({ title }) {
  return (
    <div className="artwork artwork-motion">
      <div className="motion-orbit orbit-one" />
      <div className="motion-orbit orbit-two" />
      <div className="motion-orbit orbit-three" />

      <div className="motion-core">
        <Play size={30} fill="currentColor" />
      </div>

      <div className="motion-dot dot-one" />
      <div className="motion-dot dot-two" />
      <div className="motion-dot dot-three" />
      <div className="motion-dot dot-four" />

      <div className="artwork-caption">
        <span>02 / MOTION LAB</span>
        <strong>{title}</strong>
      </div>
    </div>
  )
}

function Home() {
  const { t } = useLanguage()
  const copy = t.home

  return (
    <div className="home-page">
      <Header />

      <main className="home-content">
        <section className="hero-section">
          <div className="hero-copy">
            <div className="eyebrow">
              <Sparkles size={15} />
              <span>{copy.eyebrow}</span>
            </div>

            <h1>
              {copy.heroLine1}
              <br />
              <span>{copy.heroLine2}</span>
            </h1>

            <p className="hero-description">{copy.description}</p>

            <div className="hero-actions">
              <Link to="/creative-studio" className="primary-button">
                {copy.start}
                <ArrowUpRight size={19} />
              </Link>

              <span className="hero-note">
                <WandSparkles size={15} />
                {copy.noExperience}
              </span>
            </div>
          </div>

          <div className="hero-visual">
            <CreativeArtwork title={copy.artworkCreative} />

            <div className="hero-sticker sticker-top">
              <span>✦</span>
              Creativity starts here
            </div>

            <div className="hero-sticker sticker-bottom">
              <span className="sticker-dot" />
              Create something different
            </div>
          </div>
        </section>

        <section className="experiences-section">
          <div className="section-heading">
            <div>
              <span className="section-kicker">{copy.explore}</span>
              <h2>{copy.choose}</h2>
              <p>{copy.subtitle}</p>
            </div>

            <span className="experience-count">{copy.count}</span>
          </div>

          <div className="experience-grid">
            <Link
              to="/creative-studio"
              className="experience-card creative-card"
            >
              <div className="experience-card-top">
                <span className="experience-icon">
                  <Shapes size={21} />
                </span>
                <ArrowUpRight size={22} className="card-arrow" />
              </div>

              <CreativeArtwork title={copy.artworkCreative} />

              <div className="experience-card-info">
                <span className="card-category">{copy.creativeCategory}</span>
                <h3>{copy.creativeTitle}</h3>
                <p>{copy.creativeDescription}</p>
                <span className="card-cta">
                  {copy.creativeAction} <MoveUpRight size={16} />
                </span>
              </div>
            </Link>

            <Link
              to="/motion-lab"
              className="experience-card motion-card"
            >
              <div className="experience-card-top">
                <span className="experience-icon">
                  <Sparkles size={21} />
                </span>
                <ArrowUpRight size={22} className="card-arrow" />
              </div>

              <MotionArtwork title={copy.artworkMotion} />

              <div className="experience-card-info">
                <span className="card-category">{copy.motionCategory}</span>
                <h3>{copy.motionTitle}</h3>
                <p>{copy.motionDescription}</p>
                <span className="card-cta">
                  {copy.motionAction} <MoveUpRight size={16} />
                </span>
              </div>
            </Link>
          </div>
        </section>

        <footer className="home-footer">
          <div className="footer-brand">
            <span className="footer-mark">B.</span>
            <span>BLACKPIXEL</span>
          </div>
          <p>{copy.footerPhrase}</p>
          <span className="footer-version">{copy.footer}</span>
        </footer>
      </main>
    </div>
  )
}

export default Home

import Reveal from '../motion/Reveal.jsx'
import Picture from './Picture.jsx'
import './about-panel.css'

const TEXT =
  "At Electcare Solutions, we take pride in being one of India's most trusted providers of comprehensive electrical services, trading, and spare supply solutions. With over 11 years of proven expertise in the electrical industry, we are committed to delivering reliable, efficient, and cost-effective solutions that ensure optimal performance, safety, and sustainability."

export default function AboutPanel() {
  return (
    <section className="ap section" id="about">
      <div className="ap-grid container">
        <Reveal as="h2" className="ap-title">
          <span className="eyebrow">About us</span>
          Who we are
        </Reveal>

        <Reveal as="p" className="ap-para">
          {TEXT}
        </Reveal>

        <blockquote className="ap-quote">Your success is our blueprint.</blockquote>

        <figure className="ap-image">
          <Picture
            slot="home-about"
            src="/images/home-about-1200.webp"
            alt="Electrical control panel assembly workspace with organized wiring and automation equipment"
            width={1200}
            height={800}
            className="ap-image__picture"
            imageClassName="ap-image__img"
          />
        </figure>
      </div>
    </section>
  )
}

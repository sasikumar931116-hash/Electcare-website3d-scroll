import { useEffect } from 'react'
import { Mail, MapPin, Phone } from 'lucide-react'
import AccentDots from '../components/AccentDots.jsx'
import ContactForm from '../components/ContactForm.jsx'
import ScrollWalkthrough from '../components/ScrollWalkthrough.jsx'

export default function Home() {
  useEffect(() => {
    document.body.classList.add('theme-solid')
    return () => document.body.classList.remove('theme-solid')
  }, [])

  return (
    <div className="home-page">
      <ScrollWalkthrough />
      <HomeContactSection />
    </div>
  )
}

function HomeContactSection() {
  return (
    <section id="contact" className="section home-contact">
      <div className="container home-contact__grid">
        <div>
          <AccentDots />
          <span className="eyebrow">Get in touch</span>
          <h2>Let&apos;s Connect and Build the Future Together</h2>
          <p>
            Reach out to us for expert electrical services, control panels, genuine spare parts, and 24/7 maintenance support.
          </p>

          <div className="home-contact__details">
            <div className="home-contact__item">
              <div className="home-contact__icon" aria-hidden="true">
                <Phone size={18} />
              </div>
              <div>
                <span className="home-contact__label">Phone</span>
                <a href="tel:+918870719804" className="link-u font-semibold">
                  +91 8870719804
                </a>
              </div>
            </div>

            <div className="home-contact__item">
              <div className="home-contact__icon" aria-hidden="true">
                <Mail size={18} />
              </div>
              <div>
                <span className="home-contact__label">Email</span>
                <a href="mailto:venugopal@svgelectric.com" className="link-u font-semibold">
                  venugopal@svgelectric.com
                </a>
              </div>
            </div>

            <div className="home-contact__item">
              <div className="home-contact__icon" aria-hidden="true">
                <MapPin size={18} />
              </div>
              <div>
                <span className="home-contact__label">Address</span>
                <p className="small-copy">
                  Plot No. 136, 7th Cross, Behind Brooke Bond, Kamaraj Nagar,
                  Chinnaelasagiri, Sipcot, Hosur - 635126, Krishnagiri District,
                  Tamil Nadu, India
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="home-contact__card">
          <span className="eyebrow">Enquiry</span>
          <h3 className="card-heading">Send us a Message</h3>
          <ContactForm />
        </div>
      </div>
    </section>
  )
}

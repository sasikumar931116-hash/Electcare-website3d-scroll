import { Link } from 'react-router-dom'
import AccentDots from '../components/AccentDots'
import Picture from '../components/Picture.jsx'
import Reveal from '../motion/Reveal.jsx'
import ContactForm from '../components/ContactForm.jsx'
import FaqSection from '../components/FaqSection.jsx'
import { Phone, Mail, MapPin, Building, CreditCard, ArrowRight } from 'lucide-react'

export default function Contact() {
  return (
    <div>
      {/* Hero */}
      <section className="section section--hero section--contact-hero relative w-full h-screen overflow-hidden">
        <Picture
          slot="contact"
          alt="Contact Electcare Solutions"
          className="photo--cover"
          priority
          zoom
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-emerald-950/50 to-sky-950/35 z-10" />
        <div className="container absolute inset-0 z-20 flex flex-col justify-center pt-20">
          <Reveal className="max-w-2xl">
            <AccentDots />
            <span className="eyebrow eyebrow-on-dark">Contact Electcare</span>
            <h1 className="text-white">
              Let&apos;s Connect and Build the Future Together
            </h1>
            <p className="text-white/85 max-w-lg">
              Reach out to us for expert electrical services and maintenance solutions.
            </p>
            <Link
              to="/services"
              className="btn-primary w-fit"
            >
              Explore Services
              <span className="arrow">
                <ArrowRight size={18} />
              </span>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section bg-gradient-to-b from-white via-emerald-50/30 to-sky-50/30">
        <div className="container flex flex-col md:flex-row gap-12">
          {/* Left — Details */}
          <Reveal direction="right" className="md:w-1/2">
            <AccentDots />
            <span className="eyebrow text-emerald-700">Get in touch</span>
            <h2 className="text-slate-900">Contact Us</h2>
            <p className="text-slate-600 leading-relaxed">
              Got a <strong className="text-emerald-600">machine that needs care?</strong> Whether it&apos;s repairs or maintenance we&apos;ve got you covered. Fill out the form and our team will get back to you!
            </p>
            <p className="text-slate-500 font-medium">We can meet your industrial needs.</p>

            <div className="space-y-5">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 bg-gradient-to-br from-emerald-100 to-sky-100 rounded-full flex items-center justify-center shrink-0">
                  <Phone size={18} className="text-emerald-700" />
                </div>
                <div>
                  <p className="small-copy text-slate-400 uppercase tracking-wide">Contact</p>
                  <a href="tel:+918870719804" className="link-u font-semibold">+91 8870719804</a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 bg-gradient-to-br from-emerald-100 to-sky-100 rounded-full flex items-center justify-center shrink-0">
                  <Mail size={18} className="text-sky-700" />
                </div>
                <div>
                  <p className="small-copy text-slate-400 uppercase tracking-wide">E-mail</p>
                  <a href="mailto:venugopal@svgelectric.com" className="link-u font-semibold">venugopal@svgelectric.com</a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 bg-gradient-to-br from-emerald-100 to-sky-100 rounded-full flex items-center justify-center shrink-0">
                  <MapPin size={18} className="text-emerald-700" />
                </div>
                <div>
                  <p className="small-copy text-slate-400 uppercase tracking-wide">Working Address</p>
                  <p className="small-copy text-slate-700 leading-relaxed">Plot No. 136, 7th Cross, Behind Brooke Bond, Kamaraj Nagar, Chinnaelasagiri, Sipcot, Hosur-635126 Krishnagiri District, Tamil Nadu</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 bg-gradient-to-br from-emerald-100 to-sky-100 rounded-full flex items-center justify-center shrink-0">
                  <Building size={18} className="text-sky-700" />
                </div>
                <div>
                  <p className="small-copy text-slate-400 uppercase tracking-wide">Corporate Address</p>
                  <p className="small-copy text-slate-700 leading-relaxed">Plot No. 136, 7th Cross, Behind Brooke Bond, Kamaraj Nagar, Chinnaelasagiri, Sipcot, Hosur-635126 Krishnagiri District, Tamil Nadu</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 bg-gradient-to-br from-emerald-100 to-sky-100 rounded-full flex items-center justify-center shrink-0">
                  <CreditCard size={18} className="text-emerald-700" />
                </div>
                <div>
                  <p className="small-copy text-slate-400 uppercase tracking-wide">Corporate Identity Number</p>
                  <p className="text-slate-700 font-semibold">U27331TN2024PLC173781</p>
                  <p className="small-copy text-slate-400 mt-2 uppercase tracking-wide">Permanent Account Number</p>
                  <p className="text-slate-700 font-semibold">AAHCH5637G</p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right — Form */}
          <Reveal direction="left" delay={0.12} className="md:w-1/2">
            <div className="premium-card rounded-3xl border border-emerald-100 bg-white p-8 shadow-lg">
              <span className="eyebrow text-emerald-700">Contact form</span>
              <h3 className="card-heading text-slate-900">Send us a Message</h3>
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Map */}
      <FaqSection />
      <section className="section section--flush">
        <iframe
          title="Company Location"
          src="https://www.google.com/maps?q=Plot+No.136,+7th+Cross,+Behind+Brooke+Bond,+Kamaraj+Nagar,+Chinnaelasagiri,+Sipcot,+Hosur,+Krishnagiri+635126&output=embed"
          width="100%"
          height="450"
          className="container company-map w-full border-0"
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>
    </div>
  )
}

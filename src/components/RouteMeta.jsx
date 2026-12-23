import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

const SITE_URL = 'https://electcareglobal.com'

const ROUTE_META = {
  '/': {
    title: 'Electcare Global Private Limited | Sugarcane & Industrial Automation',
    description:
      'Precision-engineered control panels, industrial automation, sugarcane mill electrical solutions, genuine OEM spares, and 24/7 maintenance support across India.',
  },
  '/about': {
    title: 'About Us | Electcare Global Private Limited',
    description:
      'Learn about Electcare Global Private Limited (SVG Group) — 11+ years of electrical services, panel manufacturing, core values, milestones, and industrial reliability.',
  },
  '/services': {
    title: 'Our Services | Electcare Global Private Limited',
    description:
      'Multi-brand automation, repairing, AMC & CMC contracts, genuine spares supply, retrofitting, erection, on-site troubleshooting, and 24/7 online support.',
  },
  '/industries': {
    title: 'Industries We Serve | Electcare Global Private Limited',
    description:
      'Reliable electrical and automation solutions for Sugar, Cement, Beverages, Chemicals, Steel, Paper, and Water Treatment industries.',
  },
  '/sugarindustry': {
    title: 'Sugar Industry Solutions | Electcare Global Private Limited',
    description:
      'End-to-end electrical services, VFD/DC drive control, PLC & SCADA automation, and genuine spare parts across crushing, processing, refining, and packaging.',
  },
  '/contact': {
    title: 'Contact Us | Electcare Global Private Limited',
    description:
      'Get in touch with Electcare Global Private Limited in Hosur, Tamil Nadu for electrical control panels, maintenance contracts, spares, and quotes.',
  },
}

const DEFAULT_META = {
  title: 'Electcare Global Private Limited | Feel the Excellence',
  description:
    'Electrical services, trading, industrial automation, and spare supply solutions for industries across India.',
}

export default function RouteMeta() {
  const { pathname } = useLocation()

  useEffect(() => {
    const meta = ROUTE_META[pathname] ?? DEFAULT_META
    const canonicalUrl = `${SITE_URL}${pathname === '/' ? '/' : pathname}`

    document.title = meta.title

    const setMeta = (selector, attr, value) => {
      const el = document.querySelector(selector)
      if (el) el.setAttribute(attr, value)
    }

    setMeta('meta[name="description"]', 'content', meta.description)
    setMeta('meta[property="og:title"]', 'content', meta.title)
    setMeta('meta[property="og:description"]', 'content', meta.description)
    setMeta('meta[property="og:url"]', 'content', canonicalUrl)
    setMeta('meta[name="twitter:title"]', 'content', meta.title)
    setMeta('meta[name="twitter:description"]', 'content', meta.description)
    setMeta('link[rel="canonical"]', 'href', canonicalUrl)
  }, [pathname])

  return null
}

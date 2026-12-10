import './brand-logo.css'
import Picture from './Picture.jsx'

export default function BrandLogo() {
  return (
    <Picture
      className="brand-logo-picture"
      src="/images/brand-logo-640.webp"
      sources={[
        { type: 'image/avif', srcSet: '/images/brand-logo-640.avif' },
        { type: 'image/webp', srcSet: '/images/brand-logo-640.webp' },
      ]}
      alt="Electcare — Feel the Excellence"
      width={640}
      height={360}
      imageClassName="brand-logo-image"
    />
  )
}

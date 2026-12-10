import images from '../data/images.json'
import useLowPower from '../hooks/useLowPower.js'

const reportedMissingSlots = new Set()

export default function Picture({
  slot,
  src,
  sources = [],
  alt,
  sizes = '100vw',
  priority = false,
  className = '',
  imageClassName = '',
  width,
  height,
  zoom = false,
}) {
  const lowPower = useLowPower()

  if (src) {
    return (
      <picture className={className}>
        {sources.map(source => (
          <source
            key={source.type}
            type={source.type}
            srcSet={source.srcSet}
            sizes={source.sizes || sizes}
          />
        ))}
        <img
          className={imageClassName}
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          decoding="async"
        />
      </picture>
    )
  }

  const image = images[slot]
  if (!image) {
    if (!reportedMissingSlots.has(slot)) {
      console.warn(`No local image is registered for slot "${slot}". Add PEXELS_API_KEY to .env and run "npm run images".`)
      reportedMissingSlots.add(slot)
    }
    return null
  }

  const srcSet = extension =>
    image.widths.map(width => `/images/${slot}-${width}.${extension} ${width}w`).join(', ')

  return (
    <picture
      className={`photo${zoom && !lowPower ? ' photo--zoom' : ''}${lowPower ? ' photo--static' : ''}${className ? ` ${className}` : ''}`}
      style={{ backgroundColor: image.color }}
    >
      <source type="image/avif" srcSet={srcSet('avif')} sizes={sizes} />
      <source type="image/webp" srcSet={srcSet('webp')} sizes={sizes} />
      <img
        src={`/images/${slot}-1920.webp`}
        alt={alt || image.alt}
        width={image.width}
        height={image.height}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding="async"
      />
    </picture>
  )
}

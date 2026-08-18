import Image from 'next/image'
import { HTMLAttributes } from 'react'

interface Props extends HTMLAttributes<HTMLDivElement> {
  src: string
  alt: string
  ratio?: number // width / height, e.g. 16/9
  priority?: boolean
}

export default function EditorialImage({ src, alt, ratio = 16 / 9, className = '', priority = false, ...rest }: Props) {
  const paddingTop = `${(1 / ratio) * 100}%`

  // For external image hosts (e.g. source.unsplash.com) Next's
  // internal validation/optimization can sometimes prevent display
  // during local development. When the `src` is an absolute URL,
  // fall back to a plain <img> element to ensure the image renders.
  const isExternal = typeof src === 'string' && /^https?:\/\//.test(src)

  return (
    <div className={`relative w-full overflow-hidden bg-paper ${className}`} style={{ paddingTop }} {...rest}>
      {isExternal ? (
        <img
          src={src}
          alt={alt}
          className="absolute inset-0 w-full h-full object-cover rounded-none"
          loading={priority ? 'eager' : 'lazy'}
        />
      ) : (
        <Image
          src={src}
          alt={alt}
          fill
          unoptimized
          sizes="(min-width: 1024px) 800px, 100vw"
          style={{ objectFit: 'cover' }}
          className="rounded-none"
          priority={priority}
        />
      )}
    </div>
  )
}

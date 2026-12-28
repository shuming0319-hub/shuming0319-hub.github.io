import { images, type ImageName } from '../data/images'

export function Image({ name, alt, className }: { name: ImageName; alt: string; className?: string }) {
  const [width, height] = images[name]
  return <img src={`img/${name}`} width={width} height={height} alt={alt} className={className} />
}

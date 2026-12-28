import type { ImageName } from '../data/images'
import { Image } from './Image'

export type Photo = [name: ImageName, alt: string]

/** Plain photos side by side, without frames. */
export function Photos({ photos, small }: { photos: Photo[]; small?: boolean }) {
  return (
    <span className={small ? 'photos sm' : 'photos'}>
      {photos.map(([name, alt]) => (
        <span className="fr" key={name}>
          <Image name={name} alt={alt} />
        </span>
      ))}
    </span>
  )
}

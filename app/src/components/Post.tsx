import type { ReactNode } from 'react'
import type { ImageName } from '../data/images'
import { Image } from './Image'

type PostProps = {
  /** Link to the original post. Leave out if there isn't one. */
  href?: string
  image: ImageName
  alt: string
  title: ReactNode
  detail?: ReactNode
}

/** A piece of published work: picture, title and, if it helps, one line of detail. */
export function Post({ href, image, alt, title, detail }: PostProps) {
  const content = (
    <>
      <Image name={image} alt={alt} />
      <b>{title}</b>
      {detail && <span className="n">{detail}</span>}
    </>
  )
  return href ? (
    <a className="post" href={href}>
      {content}
    </a>
  ) : (
    <div className="post">{content}</div>
  )
}

'use client'

import Image from 'next/image'
import { useState } from 'react'
import { cn } from '../../../src/utils/cn'

interface Props {
  path: string | null
  alt: string
  className: string
  sizes: string
  backdrop?: boolean
  eager?: boolean
}

export default function MovieImage({ path, ...props }: Props) {
  return <ImageView key={path} path={path} {...props} />
}

function ImageView({ path, alt, className, sizes, backdrop, eager }: Props) {
  const [failed, setFailed] = useState(false)
  if (!path || failed) {
    return (
      <div className={cn(className, 'flex items-center justify-center bg-gray-300 text-sm text-gray-700')} role="img" aria-label={`${alt}: 이미지 없음`}>
        이미지 없음
      </div>
    )
  }

  return (
    <Image
      src={`https://image.tmdb.org/t/p/${backdrop ? 'w1280' : 'w500'}${path}`}
      alt={alt}
      className={className}
      width={backdrop ? 1280 : 500}
      height={backdrop ? 720 : 750}
      sizes={sizes}
      loading={eager ? 'eager' : undefined}
      onError={() => setFailed(true)}
    />
  )
}

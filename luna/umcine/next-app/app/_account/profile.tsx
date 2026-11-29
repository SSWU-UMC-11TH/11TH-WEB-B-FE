'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Profile } from '../../../src/pages/mypage/profile-view'
import { EditProfile } from '../../../src/pages/mypage/profile-edit-view'
import { movieDetailQueryOptions } from '../_movies/queries'
import MovieImage from '../_movies/movie-image'

export function MyProfile() {
  return <Profile
    movieOptions={movieDetailQueryOptions}
    editLink={(className, children) => <Link href="/mypage/edit" className={className}>{children}</Link>}
    movieLink={(id, children) => <Link href={`/movies/${id}`} className="text-inherit no-underline">{children}</Link>}
    renderPoster={(path, alt) => <MovieImage path={path} alt={alt} className="block" sizes="(max-width: 640px) 50vw, 220px" />}
  />
}

export function MyProfileEdit() {
  const router = useRouter()
  return <EditProfile onSuccess={() => router.push('/mypage')} />
}

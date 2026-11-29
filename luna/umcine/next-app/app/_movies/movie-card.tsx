import MovieImage from './movie-image'
import Link from 'next/link'
import type { MovieSummary as Movie } from '../../../src/api/movies/models'
import FavoriteButton from '../../../src/components/movies/favorite-button'

interface MovieCardProps {
  movie: Movie
  eager: boolean
}

export default function MovieCard({
  movie,
  eager,
}: MovieCardProps) {
  return (
    <article className="overflow-visible rounded-lg bg-transparent">
      <div className="relative">
        <Link className="text-inherit no-underline" href={`/movies/${movie.id}`}>
          <MovieImage eager={eager} className="poster block aspect-[2/3] w-full rounded-lg object-cover max-[640px]:h-[260px] max-[420px]:h-[420px]" sizes="(max-width: 420px) 100vw, (max-width: 640px) 50vw, (max-width: 900px) 33vw, (max-width: 1200px) 25vw, 232px" path={movie.poster_path} alt={movie.title} />
        </Link>
        <FavoriteButton movieId={movie.id} compactPosition="top-3 right-3" />
      </div>
      <div className="movie-info py-[10px]">
        <h3 className="movie-title mt-[6px] mb-1 cursor-pointer text-[15px] font-bold text-[#0f172a]">
          <Link className="text-inherit no-underline" href={`/movies/${movie.id}`}>{movie.title}</Link>
        </h3>
        <div className="movie-release text-[13px] text-[#6b7280]">{movie.release_date}</div>
      </div>
    </article>
  )
}

import type { MovieSummary as Movie } from '../../../src/api/movies/models'
import MovieCard from './movie-card'

interface MovieGridProps {
  movies: Movie[]
}

export default function MovieGrid({
  movies,
}: MovieGridProps) {
  if (!movies || movies.length === 0) {
    return <div className="p-10 text-center text-[#6b7280]">표시할 영화가 없어요.</div>
  }

  return (
    <section className="my-2 grid grid-cols-1 gap-6 min-[421px]:grid-cols-2 min-[641px]:grid-cols-3 min-[901px]:grid-cols-4 min-[1201px]:grid-cols-5">
      {movies.map((movie, index) => (
        <MovieCard
          key={movie.id}
          movie={movie}
          eager={index < 5}
        />
      ))}
    </section>
  )
}

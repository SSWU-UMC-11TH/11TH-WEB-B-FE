import { Suspense } from 'react'
import RequestStatus from '../../../../src/components/movies/request-status'
import { isValidMovieId } from '../../../lib/movie-id'
import MovieDetail from '../../_movies/detail'

type Params = Promise<{ movieId: string }>

async function MovieContent({ params }: { params: Params }) {
  const { movieId } = await params
  if (!isValidMovieId(movieId)) {
    return <RequestStatus error="잘못된 영화 ID입니다. 양의 정수를 입력해 주세요." />
  }
  return <MovieDetail movieId={Number(movieId)} />
}

export default function MoviePage({ params }: { params: Params }) {
  return (
    <main>
      <Suspense fallback={<RequestStatus />}>
        <MovieContent params={params} />
      </Suspense>
    </main>
  )
}

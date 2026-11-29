import { Suspense } from 'react'
import TemporaryPage from '../../_layout/temporary-page'

type MovieParams = Promise<{ movieId: string }>

async function MovieId({ params }: { params: MovieParams }) {
  const { movieId } = await params
  return <p className="mt-2">영화 ID: {movieId}</p>
}

export default function MoviePage({ params }: { params: MovieParams }) {
  return (
    <TemporaryPage title="영화 상세">
      <Suspense fallback={<p className="mt-2">영화 ID를 확인하는 중이에요.</p>}>
        <MovieId params={params} />
      </Suspense>
    </TemporaryPage>
  )
}

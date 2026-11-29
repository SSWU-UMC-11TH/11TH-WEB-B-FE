import { Suspense } from 'react'
import RequestStatus from '../../../src/components/movies/request-status'
import SearchMovies from '../_movies/search'

type SearchParams = Promise<{ query?: string | string[] }>

async function SearchContent({ searchParams }: { searchParams: SearchParams }) {
  const { query } = await searchParams
  const value = typeof query === 'string' ? query : ''
  return <SearchMovies key={value} query={value} />
}

export default function SearchPage({ searchParams }: { searchParams: SearchParams }) {
  return (
    <main>
      <Suspense fallback={<RequestStatus />}>
        <SearchContent searchParams={searchParams} />
      </Suspense>
    </main>
  )
}

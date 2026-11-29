import { Suspense } from 'react'
import TemporaryPage from '../_layout/temporary-page'

type SearchParams = Promise<{ query?: string | string[] }>

async function SearchTerm({ searchParams }: { searchParams: SearchParams }) {
  const { query } = await searchParams
  return typeof query === 'string' && query ? <p className="mt-2">검색어: {query}</p> : null
}

export default function SearchPage({ searchParams }: { searchParams: SearchParams }) {
  return (
    <TemporaryPage title="영화 검색">
      <Suspense fallback={null}>
        <SearchTerm searchParams={searchParams} />
      </Suspense>
    </TemporaryPage>
  )
}

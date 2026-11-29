import { NextResponse } from 'next/server'
import { isValidMovieId } from '../../../../lib/movie-id'

const unavailable = () => NextResponse.json({ error: 'Movie API unavailable' }, { status: 502 })
const invalid = () => NextResponse.json({ error: 'Invalid movie parameters' }, { status: 400 })

export async function GET(request: Request, { params }: { params: Promise<{ operation: string }> }) {
  const { operation } = await params
  const input = new URL(request.url).searchParams
  const upstreamParams = new URLSearchParams({ language: 'ko-KR' })
  let endpoint: string

  switch (operation) {
    case 'popular': {
      const page = input.get('page') ?? '1'
      if (!/^[1-9]\d*$/.test(page) || Number(page) > 500) return invalid()
      upstreamParams.set('page', page)
      endpoint = 'movie/popular'
      break
    }
    case 'search': {
      const query = input.get('query')?.trim()
      if (!query) return invalid()
      upstreamParams.set('query', query)
      upstreamParams.set('include_adult', 'false')
      endpoint = 'search/movie'
      break
    }
    case 'detail': {
      const id = input.get('id')
      if (!id || !isValidMovieId(id)) return invalid()
      endpoint = `movie/${id}`
      break
    }
    default:
      return NextResponse.json({ error: 'Unknown movie operation' }, { status: 404 })
  }

  const token = process.env.TMDB_ACCESS_TOKEN?.trim()
  if (!token) return unavailable()

  const base = (process.env.TMDB_API_BASE_URL || 'https://api.themoviedb.org/3').replace(/\/+$/, '')
  try {
    const response = await fetch(`${base}/${endpoint}?${upstreamParams}`, {
      headers: { Authorization: `Bearer ${token}`, Accept: 'application/json' },
      cache: 'no-store',
      redirect: 'error',
      signal: AbortSignal.timeout(10_000),
    })
    if (!response.ok) {
      return NextResponse.json({ error: 'Movie request failed' }, { status: response.status })
    }
    return NextResponse.json(await response.json())
  } catch (error) {
    if (error instanceof Error && error.name === 'TimeoutError') {
      return NextResponse.json({ error: 'Movie request timed out' }, { status: 504 })
    }
    return unavailable()
  }
}

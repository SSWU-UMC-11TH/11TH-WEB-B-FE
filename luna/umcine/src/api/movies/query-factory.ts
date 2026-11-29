import { queryOptions } from '@tanstack/react-query'
import type { MovieDetail, MovieListResponse, MovieSearchResponse } from './models'

interface MovieRequests {
  list: (page: number, signal: AbortSignal) => Promise<MovieListResponse>
  search: (query: string, signal: AbortSignal) => Promise<MovieSearchResponse>
  detail: (id: number, signal: AbortSignal) => Promise<MovieDetail>
}

export function createMovieQueries(request: MovieRequests) {
  return {
    moviesListQueryOptions: (page: number) => queryOptions({
      queryKey: ['movies', 'list', { page }],
      queryFn: ({ signal }) => request.list(page, signal),
    }),
    movieSearchQueryOptions: (query: string) => {
      const normalized = query.trim()
      return queryOptions({
        queryKey: ['movies', 'search', { query: normalized }],
        queryFn: ({ signal }) => request.search(normalized, signal),
        enabled: normalized.length > 0,
      })
    },
    movieDetailQueryOptions: (id: number) => queryOptions({
      queryKey: ['movies', 'detail', id],
      queryFn: ({ signal }) => request.detail(id, signal),
      enabled: Number.isSafeInteger(id) && id > 0,
      staleTime: 30_000,
    }),
  }
}

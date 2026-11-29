import ky from 'ky'
import { createMovieQueries } from '../../../src/api/movies/query-factory'
import type { MovieDetail, MovieListResponse, MovieSearchResponse } from '../../../src/api/movies/models'

export const { moviesListQueryOptions, movieSearchQueryOptions, movieDetailQueryOptions } = createMovieQueries({
  list: (page, signal) => ky.get('/api/movies/popular', { searchParams: { page }, signal, retry: 0, timeout: 12_000 }).json<MovieListResponse>(),
  search: (query, signal) => ky.get('/api/movies/search', { searchParams: { query }, signal, retry: 0, timeout: 12_000 }).json<MovieSearchResponse>(),
  detail: (id, signal) => ky.get('/api/movies/detail', { searchParams: { id }, signal, retry: 0, timeout: 12_000 }).json<MovieDetail>(),
})

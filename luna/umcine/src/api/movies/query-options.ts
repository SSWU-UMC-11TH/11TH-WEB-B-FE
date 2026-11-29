import { getMovieDetail, getMovies, searchMovies } from '.'
import { createMovieQueries } from './query-factory'

export const { moviesListQueryOptions, movieSearchQueryOptions, movieDetailQueryOptions } = createMovieQueries({
  list: (page) => getMovies({ page }),
  search: (query) => searchMovies({ query }),
  detail: (id) => getMovieDetail(id),
})

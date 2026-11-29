import { Link } from '@tanstack/react-router'
import { movieDetailQueryOptions } from '../../api/movies/query-options'
import MovieImage from '../../components/movies/movie-image'

import { Profile } from './profile-view'

export default function MyPage() {
  return <Profile
    movieOptions={movieDetailQueryOptions}
    editLink={(className, children) => <Link to="/mypage/edit" className={className}>{children}</Link>}
    movieLink={(id, children) => <Link to="/movies/$movieId" params={{ movieId: String(id) }} className="text-inherit no-underline">{children}</Link>}
    renderPoster={(path, alt) => <MovieImage path={path} alt={alt} className="block" />}
  />
}

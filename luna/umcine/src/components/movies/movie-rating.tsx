import React from 'react'
import { Link } from '@tanstack/react-router'
import MovieRatingView from './movie-rating-view'

export default function MovieRating({ movieId }: { movieId: number }) {
  return <MovieRatingView movieId={movieId} loginLink={<Link to="/login" className="mt-2 inline-block text-sm text-[#2563eb]">로그인하고 평점 남기기</Link>} />
}

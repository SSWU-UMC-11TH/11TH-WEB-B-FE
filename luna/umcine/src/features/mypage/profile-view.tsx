import React from 'react'
import { useQueries } from '@tanstack/react-query'
import { useFavoritesQuery } from '../../hooks/use-favorites'
import { useMeQuery } from '../../hooks/use-me-query'
import { useAuthStore } from '../../stores/auth-store'
import { getApiErrorMessage } from '../../utils/api-error-message'
import type { createMovieQueries } from '../../api/movies/query-factory'

interface ProfileProps {
  movieOptions: ReturnType<typeof createMovieQueries>['movieDetailQueryOptions']
  editLink: (className: string, children: React.ReactNode) => React.ReactNode
  movieLink: (id: number, children: React.ReactNode) => React.ReactNode
  renderPoster: (path: string | null, alt: string) => React.ReactNode
}

export function Profile({ movieOptions, editLink, movieLink, renderPoster }: ProfileProps) {
  const hasToken = useAuthStore((state) => Boolean(state.accessToken))
  const member = useMeQuery()
  const favorites = useFavoritesQuery(hasToken && Boolean(member.data))
  const bookmarkedMovieIds = favorites.data?.map(({ movieId }) => movieId) ?? []

  const [page, setPage] = React.useState(1)
  const totalPages = Math.max(1, Math.ceil(bookmarkedMovieIds.length / 5))
  const currentPage = Math.min(page, totalPages)
  const visibleIds = bookmarkedMovieIds.slice((currentPage - 1) * 5, currentPage * 5)
  const movieQueries = useQueries({ queries: visibleIds.map(movieOptions) })

  return (
    <main className="account-page profile-page">
      <section className="profile-layout">
        <div className="profile-heading">
          <h1 className="text-[40px] font-bold tracking-[-0.03em] text-[#111827]">내 정보</h1>
          {editLink("inline-flex h-11 items-center justify-center rounded-[10px] bg-[#2563eb] px-5 text-[14px] font-semibold text-white no-underline transition hover:bg-[#1d4ed8]", "정보 수정")}
        </div>

        <div className="pt-8">
          <div className="mb-8">
            <p className="mb-5 text-[16px] font-semibold text-[#111827]">기본 정보</p>

            <div className="flex items-center gap-6 border-t border-[#e5e7eb] pt-6">
              <div className="flex size-[64px] items-center justify-center rounded-full bg-[#dfe4ea] text-[26px] font-bold text-[#374151]">
                <img src="/icons/person.svg" alt="" className="profile-person" />
              </div>

              <div className="grid w-full max-w-[520px] grid-cols-[140px_1fr] items-center gap-y-4 text-[16px]">
                <span className="text-[#6b7280]">닉네임</span>
                <span className="font-semibold text-[#111827]">{member.data?.nickname ?? '—'}</span>

                <span className="text-[#6b7280]">이메일</span>
                <span className="font-semibold text-[#111827]">{member.data?.email ?? '—'}</span>
              </div>
            </div>
          </div>

          <div>
            <p className="mb-5 text-[16px] font-semibold text-[#111827]">내 즐겨찾기</p>

            {favorites.isPending ? (
              <p role="status">즐겨찾기를 불러오는 중이에요.</p>
            ) : favorites.isError ? (
              <div>
                <p role="alert">{getApiErrorMessage(favorites.error)}</p>
                <button type="button" className="text-[#2563eb]" onClick={() => void favorites.refetch()}>다시 불러오기</button>
              </div>
            ) : bookmarkedMovieIds.length === 0 ? (
              <div className="flex min-h-[220px] items-center justify-center rounded-[16px] border border-dashed border-[#dfe4ea] bg-white text-center text-[15px] text-[#6b7280]">
                아직 즐겨찾기한 영화가 없어요.
              </div>
            ) : (
              <>
                <div className="favorite-grid">
                  {movieQueries.map((query, index) => (
                    <article key={visibleIds[index]}>
                      {query.data ? (
                        movieLink(query.data.id, <>
                          {renderPoster(query.data.poster_path, query.data.title)}
                          <h3>{query.data.title}</h3>
                          <p>{query.data.release_date?.replaceAll('-', '.')}</p>
                        </>)
                      ) : (
                        <div className="flex h-[274px] items-center justify-center rounded-[10px] bg-[#e3e5e9] text-sm" role="status">
                          {query.isError ? <button onClick={() => void query.refetch()}>다시 불러오기</button> : '불러오는 중…'}
                        </div>
                      )}
                    </article>
                  ))}
                </div>
                <nav className="favorites-pagination" aria-label="즐겨찾기 페이지">
                  <button aria-label="이전 페이지" disabled={currentPage === 1} onClick={() => setPage(currentPage - 1)}><img src="/icons/chevron-left.svg" alt="" /></button>
                  <button aria-current="page">{currentPage}</button>
                  <button aria-label="다음 페이지" disabled={currentPage === totalPages} onClick={() => setPage(currentPage + 1)}><img src="/icons/chevron-right.svg" alt="" /></button>
                </nav>
              </>
            )}
          </div>
        </div>
      </section>
    </main>
  )
}

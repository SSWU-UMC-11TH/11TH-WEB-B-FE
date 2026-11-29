import { create, type StateCreator } from 'zustand'
import { persist } from 'zustand/middleware'

interface BookmarkStore {
  bookmarkedMovieIds: number[]
  toggleBookmark: (movieId: number) => void
}

const createBookmarks: StateCreator<BookmarkStore> = (set) => ({
  bookmarkedMovieIds: [],
  toggleBookmark: (movieId) =>
    set((state) => ({
      bookmarkedMovieIds: state.bookmarkedMovieIds.includes(movieId)
        ? state.bookmarkedMovieIds.filter((id) => id !== movieId)
        : [...state.bookmarkedMovieIds, movieId],
    })),
})

export const useBookmarkStore = typeof window === 'undefined'
  ? create<BookmarkStore>()(createBookmarks)
  : create<BookmarkStore>()(
      persist(createBookmarks, {
        name: 'umcine-bookmark-store',
        partialize: ({ bookmarkedMovieIds }) => ({ bookmarkedMovieIds }),
      }),
    )

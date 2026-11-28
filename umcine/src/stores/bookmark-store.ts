import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

interface BookmarkStore {
  bookmarkedMovieIds: number[];
  // localStorage에서 북마크를 불러왔는지 나타내요. 불러오기 전에는 빈 목록이 실제 상태가 아니에요.
  hasHydrated: boolean;
  toggleBookmark: (movieId: number) => void;
  removeBookmark: (movieId: number) => void;
}

// 목록, 검색, 상세 화면이 같은 북마크 상태를 보도록 컴포넌트 바깥의 store에서 관리해요.
// persist로 localStorage에 저장해 새로고침이나 브라우저 재실행 뒤에도 북마크를 복원해요.
// 서버에는 localStorage가 없어요. 서버 HTML과 브라우저의 첫 렌더가 같도록 store를 만들 때는 복원하지 않고(skipHydration),
// 마운트 뒤 Providers에서 rehydrate()를 호출해 복원해요.
export const useBookmarkStore = create<BookmarkStore>()(
  persist(
    (set) => ({
      bookmarkedMovieIds: [],
      hasHydrated: false,
      toggleBookmark: (movieId) =>
        set((state) => ({
          bookmarkedMovieIds: state.bookmarkedMovieIds.includes(movieId)
            ? state.bookmarkedMovieIds.filter((id) => id !== movieId)
            : [...state.bookmarkedMovieIds, movieId],
        })),
      removeBookmark: (movieId) =>
        set((state) => ({
          bookmarkedMovieIds: state.bookmarkedMovieIds.filter((id) => id !== movieId),
        })),
    }),
    {
      name: "umcine-bookmark-store",
      storage: createJSONStorage(() => localStorage),
      // action 함수는 저장할 수 없으니 영화 ID 배열만 저장해요.
      partialize: (state) => ({
        bookmarkedMovieIds: state.bookmarkedMovieIds,
      }),
      skipHydration: true,
      // 저장 공간을 읽지 못해도 기본값으로 화면을 열 수 있게 복원 시도가 끝나면 항상 완료로 표시해요.
      onRehydrateStorage: () => () => {
        useBookmarkStore.setState({ hasHydrated: true });
      },
    },
  ),
);

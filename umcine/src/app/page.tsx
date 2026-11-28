import type { Metadata } from "next";
import { MovieListPage } from "../views/movies/movie-list-page";

export const metadata: Metadata = {
  // layout.tsx의 title.template은 하위 경로에만 적용되고, 같은 위치의 page.tsx에는 적용되지 않아요.
  title: { absolute: "영화 목록 | UMCine" },
  description: "지금 인기 있는 영화를 둘러봐요.",
};

// 페이지는 Server Component로 두어 metadata를 export하고, 상호작용은 Client Component인 화면에서 처리해요.
export default function HomePage() {
  return <MovieListPage />;
}

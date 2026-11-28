import type { Metadata } from "next";
import { Suspense } from "react";
import { MovieDetailPage } from "../../../views/movies/movie-detail-page";

export const metadata: Metadata = {
  title: "영화 상세",
  description: "영화의 줄거리와 정보를 확인하고 평점을 남겨요.",
};

// TanStack Router의 movies.$movieId.tsx예요. [movieId]가 동적 경로예요.
// 영화 번호는 요청을 받아야 알 수 있어서, useParams를 쓰는 화면을 Suspense로 감싸요.
export default function Page() {
  return (
    <Suspense
      fallback={<p className="py-16 text-center text-[#8b929c]">영화 정보를 불러오는 중이에요.</p>}
    >
      <MovieDetailPage />
    </Suspense>
  );
}

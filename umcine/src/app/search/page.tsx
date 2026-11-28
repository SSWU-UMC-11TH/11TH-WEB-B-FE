import type { Metadata } from "next";
import { Suspense } from "react";
import { SearchPage } from "../../views/movies/search-page";

export const metadata: Metadata = {
  title: "영화 검색",
  description: "보고 싶은 영화를 제목으로 검색해요.",
};

// SearchPage는 useSearchParams로 검색어를 읽어요. 검색어는 요청을 받아야 알 수 있으므로
// Suspense로 감싸 나머지 화면(헤더 등)은 미리 만들고, 검색 화면은 브라우저에서 렌더링해요.
export default function Page() {
  return (
    <Suspense
      fallback={<p className="py-16 text-center text-[#8b929c]">검색 화면을 불러오는 중이에요.</p>}
    >
      <SearchPage />
    </Suspense>
  );
}

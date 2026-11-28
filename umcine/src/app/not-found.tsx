import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "페이지를 찾을 수 없어요",
};

// TanStack Router의 notFoundComponent 역할을 해요.
export default function NotFound() {
  return (
    <main className="mx-auto w-full max-w-[1440px] px-6 py-20 text-center text-[#606774] md:px-20">
      페이지를 찾을 수 없어요.
    </main>
  );
}

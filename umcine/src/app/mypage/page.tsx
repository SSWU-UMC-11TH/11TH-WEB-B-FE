import type { Metadata } from "next";
import { MyPage } from "../../views/member/my-page";

export const metadata: Metadata = {
  title: "내 정보",
  description: "내 프로필과 즐겨찾기한 영화를 확인해요.",
};

export default function Page() {
  return <MyPage />;
}

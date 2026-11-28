import type { Metadata } from "next";
import { ProfileEditPage } from "../../../views/member/profile-edit-page";

export const metadata: Metadata = {
  title: "내 정보 수정",
  description: "닉네임과 프로필 이미지를 변경해요.",
};

// TanStack Router의 mypage_.edit.tsx예요. Next.js는 layout.tsx가 있을 때만 레이아웃이 중첩되므로
// 폴더를 그대로 중첩해도 /mypage 화면 안에 들어가지 않아요.
export default function Page() {
  return <ProfileEditPage />;
}

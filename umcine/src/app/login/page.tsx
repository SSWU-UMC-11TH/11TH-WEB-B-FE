import type { Metadata } from "next";
import { LoginPage } from "../../views/auth/login-page";

export const metadata: Metadata = {
  title: "로그인",
  description: "UMCine에 로그인해요.",
};

export default function Page() {
  return <LoginPage />;
}

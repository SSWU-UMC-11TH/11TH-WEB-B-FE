"use client";

import { useEffect, useState, type ReactNode } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { useBookmarkStore } from "../stores/bookmark-store";
import { useProfileStore } from "../stores/profile-store";

const ONE_MINUTE = 60 * 1000;

interface ProvidersProps {
  children: ReactNode;
}

// QueryClientProvider는 React Context를 사용하므로 Client Component에서 감싸요.
export function Providers({ children }: ProvidersProps) {
  // 캐시와 요청 설정을 관리하는 객체예요. 앱 전체에서 하나를 함께 써요.
  // 모듈 최상단에서 만들면 서버에서 여러 요청이 같은 캐시를 공유할 수 있어, 컴포넌트마다 한 번만 만들어요.
  // 받아 온 데이터를 1분 동안 최신으로 보고, 그동안은 다시 요청하지 않아요.
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: { queries: { staleTime: ONE_MINUTE } },
      }),
  );

  // useEffect는 브라우저에서만 실행돼요. 여기서 localStorage에 저장된 북마크와 프로필을 불러와요.
  useEffect(() => {
    useBookmarkStore.persist.rehydrate();
    useProfileStore.getState().hydrate();
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      {children}
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
}

// NEXT_PUBLIC_ 접두사가 붙은 값은 빌드할 때 코드에 직접 들어가 브라우저에서도 읽을 수 있어요.
// 빌드 도구가 값을 찾아 바꿀 수 있도록 process.env.이름 형태 그대로 읽어요.
const tmdbApiBaseUrl = process.env.NEXT_PUBLIC_TMDB_API_BASE_URL;
const tmdbAccessToken = process.env.NEXT_PUBLIC_TMDB_ACCESS_TOKEN;

if (!tmdbApiBaseUrl || !tmdbAccessToken) {
  throw new Error("TMDB 환경 변수가 필요해요.");
}

export const env = {
  tmdbApiBaseUrl,
  tmdbAccessToken,
};

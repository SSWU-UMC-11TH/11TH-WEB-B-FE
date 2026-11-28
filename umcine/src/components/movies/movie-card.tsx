import Image from "next/image";
import Link from "next/link";
import type { TmdbMovieListItem } from "../../api/movies/models";
import { BookmarkIcon, BookmarkOutlineIcon } from "../icons";
import { cn } from "../../utils/cn";
import { formatReleaseDate } from "../../utils/movies/format-release-date";
import { getTmdbPosterUrl } from "../../utils/movies/tmdb-image";
import { useBookmarkStore } from "../../stores/bookmark-store";

interface MovieCardProps {
  movie: TmdbMovieListItem;
}

export function MovieCard({ movie }: MovieCardProps) {
  const isBookmarked = useBookmarkStore((state) =>
    state.bookmarkedMovieIds.includes(movie.id),
  );
  const toggleBookmark = useBookmarkStore((state) => state.toggleBookmark);
  const posterUrl = getTmdbPosterUrl(movie.poster_path);

  return (
    <article className="relative flex flex-col gap-1">
      <div className="relative aspect-[241.6/274] overflow-hidden rounded-lg bg-[#e9ecef]">
        {posterUrl ? (
          // next/image는 기본으로 지연 로딩해요. sizes는 movie-grid의 열 개수(2/3/4/5열)에 맞춰요.
          <Image
            className="object-cover"
            src={posterUrl}
            alt={`${movie.title} 포스터`}
            fill
            sizes="(min-width: 1280px) 20vw, (min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
          />
        ) : (
          <div className="grid h-full w-full place-items-center text-xs text-[#969da8]">
            이미지 없음
          </div>
        )}
        <button
          type="button"
          className={cn(
            "absolute right-[11px] top-[10px] z-10 grid h-8 w-8 place-items-center rounded-lg transition-colors hover:opacity-90",
            isBookmarked
              ? "bg-blue-600 text-white"
              : "bg-white text-[#17191e]",
          )}
          aria-pressed={isBookmarked}
          aria-label={
            isBookmarked
              ? `${movie.title} 북마크 해제`
              : `${movie.title} 북마크 추가`
          }
          onClick={() => toggleBookmark(movie.id)}
        >
          {isBookmarked ? (
            <BookmarkIcon width={16} height={16} />
          ) : (
            <BookmarkOutlineIcon width={16} height={16} />
          )}
        </button>
      </div>

      <div className="flex flex-col gap-1">
        {/* after:inset-0으로 링크의 클릭 영역을 카드 전체로 넓혀요. */}
        <h3 className="text-base font-bold leading-5 text-[#17191e]">
          <Link
            href={`/movies/${movie.id}`}
            className="after:absolute after:inset-0 after:rounded-lg focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-blue-600"
          >
            {movie.title}
          </Link>
        </h3>
        <p className="text-xs leading-4 text-[#969da8]">{formatReleaseDate(movie.release_date)}</p>
      </div>
    </article>
  );
}

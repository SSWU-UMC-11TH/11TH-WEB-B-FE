import { PersonIcon } from "../icons";

interface ProfileAvatarProps {
  imageDataUrl: string | null;
}

export function ProfileAvatar({ imageDataUrl }: ProfileAvatarProps) {
  return (
    <div className="grid h-[82px] w-[82px] shrink-0 place-items-center overflow-hidden rounded-full bg-[#e3e6eb] text-[#17191e]">
      {imageDataUrl ? (
        // 사용자가 고른 파일을 읽은 data URL이라 next/image로 최적화할 원본 서버가 없어요. img를 그대로 사용해요.
        // eslint-disable-next-line @next/next/no-img-element
        <img src={imageDataUrl} alt="프로필 이미지" className="h-full w-full object-cover" />
      ) : (
        <PersonIcon width={48} height={48} />
      )}
    </div>
  );
}

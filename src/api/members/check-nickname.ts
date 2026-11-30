type NicknameCheckResponse = {
    available: boolean;
};

export async function checkNickname(
    nickname: string,
): Promise<NicknameCheckResponse> {
    const response = await fetch(
        `http://localhost:8080/members/nickname/${encodeURIComponent(nickname)}`,
    );

    if (!response.ok) {
        throw new Error("닉네임 중복 확인에 실패했습니다.");
    }

    return response.json();
}
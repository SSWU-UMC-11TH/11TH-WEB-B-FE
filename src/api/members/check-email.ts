export type EmailCheckResponse = {
    available: boolean;
};

export async function checkEmail(
    email: string,
): Promise<EmailCheckResponse> {
    const response = await fetch(
        `http://localhost:8080/members/email/${encodeURIComponent(email)}`,
    );

    if (!response.ok) {
        throw new Error("이메일 중복 확인에 실패했습니다.");
    }

    return response.json();
}
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const { email, password } = await request.json();

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/v1/auth/register`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    },
  );

  if (response.status === 409) {
    return NextResponse.json(
      { error: "Email already registered" },
      { status: 409 },
    );
  }

  const data = await response.json();

  if (response.ok) {
    const cookieStore = await cookies();

    cookieStore.set("refreshToken", data.refreshToken, {
      httpOnly: true,
      secure: true,
      sameSite: "strict",
      path: "/",
    });
  }

  return NextResponse.json({
    accessToken: data.accessToken,
  });
}

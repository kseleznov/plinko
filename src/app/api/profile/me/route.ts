import { NextResponse } from "next/server";
import { getAuthHeader } from "@/shared/api/getAuthHeader";

export async function GET(request: Request) {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/v1/profile/me`,
    { headers: getAuthHeader(request) },
  );

  if (!response.ok) {
    return NextResponse.json({}, { status: response.status });
  }

  const data = await response.json();
  return NextResponse.json(data);
}

export async function PATCH(request: Request) {
  const body = await request.json();
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/v1/profile/me`,
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        ...getAuthHeader(request),
      },
      body: JSON.stringify(body),
    },
  );

  if (!response.ok) {
    return NextResponse.json({}, { status: response.status });
  }

  const data = await response.json();
  return NextResponse.json(data);
}

import { getAuthHeader } from "@/shared/api/getAuthHeader";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/v1/progression/daily/claim`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...getAuthHeader(request),
      },
    },
  );

  if (!response.ok) {
    return NextResponse.json({}, { status: response.status });
  }

  const data = await response.json();

  return NextResponse.json(data);
}

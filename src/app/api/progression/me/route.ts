import { getAuthHeader } from "@/shared/api/getAuthHeader";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/v1/progression/me`,
    { headers: getAuthHeader(request) },
  );

  if (!response.ok) {
    return NextResponse.json({}, { status: response.status });
  }

  const data = await response.json();

  return NextResponse.json(data);
}

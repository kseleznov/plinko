import { NextResponse } from "next/server";
import { getAuthHeader } from "@/shared/api/getAuthHeader";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.toString() ? `?${searchParams.toString()}` : "";

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/v1/bets${query}`,
    { headers: getAuthHeader(request) },
  );

  if (!response.ok) {
    return NextResponse.json({}, { status: response.status });
  }

  const data = await response.json();
  return NextResponse.json(data);
}

export async function POST(request: Request) {
  const { amount, risk, rows } = await request.json();

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/v1/bets`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...getAuthHeader(request),
      },
      body: JSON.stringify({ amount, risk, rows }),
    },
  );

  if (!response.ok) {
    return NextResponse.json({}, { status: response.status });
  }

  const data = await response.json();
  return NextResponse.json(data);
}

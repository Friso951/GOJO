// Deprecated — use /api/reservations instead.
import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json(
    { error: "This endpoint is deprecated. Use /api/reservations." },
    { status: 410 }
  );
}

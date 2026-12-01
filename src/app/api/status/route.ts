import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({ tmdb: Boolean(process.env.TMDB_READ_TOKEN) });
}

import { NextResponse } from "next/server";
import { getSmsByPhone } from "@/lib/smsStore";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const phone = searchParams.get("phone");

  if (!phone) {
    return NextResponse.json(
      { error: "Le paramètre phone est requis." },
      { status: 400 }
    );
  }

  const messages = getSmsByPhone(phone);

  return NextResponse.json({ messages }, { status: 200 });
}

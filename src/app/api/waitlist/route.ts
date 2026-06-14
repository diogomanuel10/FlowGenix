import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let body: {
    email?: string;
    name?: string;
    company?: string;
    locale?: string;
  };

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid_body" }, { status: 400 });
  }

  const email = (body.email ?? "").trim().toLowerCase();
  const name = (body.name ?? "").trim() || null;
  const company = (body.company ?? "").trim() || null;
  const locale = body.locale === "en" ? "en" : "pt";

  if (!EMAIL_REGEX.test(email)) {
    return NextResponse.json({ error: "invalid_email" }, { status: 400 });
  }

  const supabase = getSupabaseAdmin();

  if (!supabase) {
    // No credentials configured yet — log so local dev still works end-to-end.
    console.warn(
      "[waitlist] Supabase not configured. Signup received but not stored:",
      { email, name, company, locale }
    );
    return NextResponse.json({ ok: true, stored: false });
  }

  const { error } = await supabase
    .from("waitlist")
    .insert({ email, name, company, locale });

  if (error) {
    // 23505 = unique_violation (email already on the list).
    if (error.code === "23505") {
      return NextResponse.json({ error: "duplicate" }, { status: 409 });
    }
    console.error("[waitlist] Insert failed:", error);
    return NextResponse.json({ error: "server_error" }, { status: 500 });
  }

  return NextResponse.json({ ok: true, stored: true });
}

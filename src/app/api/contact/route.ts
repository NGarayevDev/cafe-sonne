import { NextRequest, NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase";
import { Resend } from "resend";
import { contactOwnerEmail } from "@/lib/emails";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, subject, message, locale = "de" } = body;

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Save to Supabase
    const { data, error } = await getSupabaseAdmin()
      .from("contact_messages")
      .insert([{ name, email, subject, message, locale }])
      .select()
      .single();

    if (error) {
      console.error("Supabase error:", error);
      return NextResponse.json({ error: "Database error" }, { status: 500 });
    }

    // Email to cafe owner
    const cafeEmail = process.env.CAFE_EMAIL!;
    await resend.emails.send({
      from: "Café Sonne Website <onboarding@resend.dev>",
      to: cafeEmail,
      replyTo: email,
      ...contactOwnerEmail({ name, email, subject, message }),
    });

    return NextResponse.json({ success: true, id: data.id }, { status: 201 });
  } catch (err) {
    console.error("Contact API error:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

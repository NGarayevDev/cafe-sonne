import { NextRequest, NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase";
import { Resend } from "resend";
import { reservationOwnerEmail, reservationGuestEmail } from "@/lib/emails";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, phone, date, time, guests, message, locale = "de" } = body;

    // Validation
    if (!name || !email || !date || !time || !guests) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Save to Supabase
    const { data, error } = await getSupabaseAdmin()
      .from("reservations")
      .insert([{ name, email, phone, date, time, guests, message, locale }])
      .select()
      .single();

    if (error) {
      console.error("Supabase error:", error);
      return NextResponse.json({ error: "Database error" }, { status: 500 });
    }

    // Send emails
    const cafeEmail = process.env.CAFE_EMAIL!;

    await Promise.allSettled([
      // Email to cafe owner
      resend.emails.send({
        from: "Café Sonne Website <onboarding@resend.dev>",
        to: cafeEmail,
        ...reservationOwnerEmail({ name, email, phone, date, time, guests, message }),
      }),
      // Confirmation email to guest
      resend.emails.send({
        from: "Café Sonne <onboarding@resend.dev>",
        to: email,
        ...reservationGuestEmail({ name, date, time, guests, locale }),
      }),
    ]);

    return NextResponse.json({ success: true, id: data.id }, { status: 201 });
  } catch (err) {
    console.error("Reservation API error:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

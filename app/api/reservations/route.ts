import { NextRequest, NextResponse } from "next/server";
import { getSupabase } from "@/lib/supabase";
import {
  sendReservationConfirmation,
  sendAdminReservationNotification,
} from "@/lib/resend";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, phone, date, time, guests, specialRequests } = body;

    if (!name || !email || !phone || !date || !time || !guests) {
      return NextResponse.json(
        { error: "Please fill in all required fields." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const reservationDate = new Date(date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (reservationDate < today) {
      return NextResponse.json(
        { error: "Please select a future date." },
        { status: 400 }
      );
    }

    const supabase = getSupabase();
    const { error: dbError } = await supabase.from("reservations").insert({
      name,
      email,
      phone,
      date,
      time,
      guests: parseInt(guests, 10) || guests,
      special_requests: specialRequests || null,
      status: "pending",
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } as any);

    if (dbError) {
      console.error("Supabase error:", dbError);
      return NextResponse.json(
        { error: "Failed to save reservation. Please try again." },
        { status: 500 }
      );
    }

    const guestCount = parseInt(guests, 10) || 1;
    await Promise.allSettled([
      sendReservationConfirmation({ to: email, name, date, time, guests: guestCount }),
      sendAdminReservationNotification({
        name, email, phone, date, time, guests: guestCount, specialRequests,
      }),
    ]);

    return NextResponse.json(
      { success: true, message: "Reservation received." },
      { status: 201 }
    );
  } catch (error) {
    console.error("Reservation API error:", error);
    return NextResponse.json(
      { error: "Internal server error. Please try again." },
      { status: 500 }
    );
  }
}

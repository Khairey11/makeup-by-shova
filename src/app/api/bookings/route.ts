import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET() {
  try {
    if (!db) {
      return NextResponse.json({ bookedDates: [] });
    }
    const bookings = await db.booking.findMany({
      where: { status: 'confirmed' },
      select: { date: true },
    });
    return NextResponse.json({
      bookedDates: bookings.map((b: { date: string }) => b.date),
    });
  } catch {
    return NextResponse.json({ bookedDates: [] });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, whatsapp, date, venue, package: pkg } = body;

    if (!name || !whatsapp || !date || !venue || !pkg) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      );
    }

    if (!db) {
      // No database available — accept booking and redirect to WhatsApp
      return NextResponse.json({ success: true, whatsapp: true });
    }

    // Check if date already booked
    const existing = await db.booking.findFirst({
      where: { date, status: 'confirmed' },
    });

    if (existing) {
      return NextResponse.json(
        { error: 'This date is already booked' },
        { status: 409 }
      );
    }

    const booking = await db.booking.create({
      data: {
        name,
        whatsapp,
        date,
        venue,
        package: pkg,
        status: 'pending',
      },
    });

    return NextResponse.json({ success: true, booking });
  } catch {
    return NextResponse.json({ success: true, whatsapp: true });
  }
}

import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const fullName = String(body?.fullName ?? '').trim().slice(0, 120);
    const email = String(body?.email ?? '').trim().slice(0, 180);
    const phone = String(body?.phone ?? '').trim().slice(0, 40);
    const dateLabel = String(body?.dateLabel ?? '').trim().slice(0, 40);
    const timeSlot = String(body?.timeSlot ?? '').trim().slice(0, 24);
    const consultationType = body?.consultationType === 'in-salon' ? 'in-salon' : 'virtual';
    const notes = String(body?.notes ?? '').trim().slice(0, 500);

    if (fullName.length < 2 || !email.includes('@') || phone.length < 4 || !dateLabel || !timeSlot) {
      return NextResponse.json(
        { error: 'Please provide complete client name, email, phone, date, and preferred session time.' },
        { status: 400 }
      );
    }

    const appointmentId = `apt_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;

    return NextResponse.json({
      confirmed: true,
      appointmentId,
      consultationType,
      dateLabel,
      timeSlot,
      conciergeDesk:
        consultationType === 'in-salon'
          ? 'Fifth Avenue Private Salon · Suite 1402, New York'
          : 'Private GIA Gemologist Encrypted Video Room',
      notesSaved: notes.length > 0,
    });
  } catch {
    return NextResponse.json({ error: 'Invalid appointment payload.' }, { status: 400 });
  }
}

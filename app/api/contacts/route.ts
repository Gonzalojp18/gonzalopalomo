import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Contact from '@/lib/models/Contact';
import { requireAdmin } from '@/lib/auth';

export async function GET(req: NextRequest) {
  const auth = requireAdmin(req);
  if (auth) return auth;

  try {
    await connectDB();
    const contacts = await Contact.find({}).sort({ createdAt: -1 });
    return NextResponse.json(contacts);
  } catch {
    return NextResponse.json({ error: 'Error fetching contacts' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const body = await req.json();
    const { firstName, lastName, phone, projectType, message } = body;

    if (!firstName || !lastName || !phone || !projectType || !message) {
      return NextResponse.json({ error: 'Todos los campos son requeridos' }, { status: 400 });
    }

    const contact = await Contact.create({ firstName, lastName, phone, projectType, message });
    return NextResponse.json(contact, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Error saving contact' }, { status: 500 });
  }
}

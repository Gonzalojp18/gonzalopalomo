import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import SiteSettings from '@/lib/models/SiteSettings';
import { requireAdmin } from '@/lib/auth';

// GET /api/settings — devuelve el documento único de configuración
export async function GET() {
  try {
    await connectDB();
    const settings = await SiteSettings.findOne({ key: 'main' });
    return NextResponse.json(settings ?? { hobbyCaption: '' });
  } catch (error) {
    return NextResponse.json({ error: 'Error interno' }, { status: 500 });
  }
}

// PUT /api/settings — actualiza (o crea) el documento único
export async function PUT(req: NextRequest) {
  const auth = requireAdmin(req);
  if (auth) return auth;

  try {
    await connectDB();
    const body = await req.json();
    const settings = await SiteSettings.findOneAndUpdate(
      { key: 'main' },
      { $set: body },
      { new: true, upsert: true }
    );
    return NextResponse.json(settings);
  } catch (error) {
    return NextResponse.json({ error: 'Error al guardar' }, { status: 500 });
  }
}

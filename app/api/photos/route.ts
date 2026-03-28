// ── GET /api/photos — Lista imágenes de portfolio/photography ─────
//
// Devuelve array de { url, public_id, width, height, alt? }
// Ordenado por fecha de creación descendente (más reciente primero)
// Usado por el panel Panel 4 (Photography) del About horizontal scroll

import { NextResponse } from "next/server";
import cloudinary from "@/lib/cloudinary";

export interface CloudinaryPhoto {
  url: string;
  public_id: string;
  width: number;
  height: number;
}

export async function GET() {
  try {
    const result = await cloudinary.search
      .expression("folder:portfolio/photography")
      .sort_by("created_at", "desc")
      .with_field("context")
      .max_results(50)
      .execute();

    const photos: CloudinaryPhoto[] = result.resources.map(
      (r: { secure_url: string; public_id: string; width: number; height: number }) => ({
        url: r.secure_url,
        public_id: r.public_id,
        width: r.width,
        height: r.height,
      })
    );

    return NextResponse.json(photos);
  } catch (err) {
    console.error("[photos] Error:", err);
    return NextResponse.json([], { status: 500 });
  }
}

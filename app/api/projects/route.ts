import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Project from "@/lib/models/Project";
import { requireAdmin } from "@/lib/auth";

// GET /api/projects → Obtener todos los proyectos
export async function GET() {
  try {
    await connectDB();
    // Ordenamos por `order` ascendente, y luego por fecha de creación descendente
    const projects = await Project.find({}).sort({ order: 1, createdAt: -1 });
    return NextResponse.json(projects, { status: 200 });
  } catch (error) {
    console.error("GET /api/projects Error:", error);
    return NextResponse.json(
      { error: "Error interno del servidor", details: error },
      { status: 500 }
    );
  }
}

// POST /api/projects → Crear nuevo proyecto
export async function POST(req: NextRequest) {
  const auth = requireAdmin(req);
  if (auth) return auth;

  try {
    await connectDB();
    const body = await req.json();
    
    // Mongoose Validations fallarán automáticamente si faltan campos required
    const newProject = await Project.create(body);
    
    return NextResponse.json(newProject, { status: 201 });
  } catch (error: any) {
    console.error("POST /api/projects Error:", error);
    return NextResponse.json(
      { error: "Fallo al crear proyecto", details: error.message },
      { status: 400 }
    );
  }
}

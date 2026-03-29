import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Project from "@/lib/models/Project";
import { requireAdmin } from "@/lib/auth";

type RouteParams = {
  params: Promise<{ id: string }>;
};

// GET /api/projects/:id → Obtener un proyecto específico
export async function GET(req: Request, { params }: RouteParams) {
  try {
    const { id } = await params;
    await connectDB();
    
    const project = await Project.findById(id);
    if (!project) {
      return NextResponse.json({ error: "Proyecto no encontrado" }, { status: 404 });
    }
    
    return NextResponse.json(project, { status: 200 });
  } catch (error: any) {
    console.error("GET /api/projects/[id] Error:", error);
    return NextResponse.json({ error: "ID inválido o error interno", details: error.message }, { status: 500 });
  }
}

// PUT /api/projects/:id → Actualizar un proyecto
export async function PUT(req: NextRequest, { params }: RouteParams) {
  const auth = requireAdmin(req);
  if (auth) return auth;
  try {
    const { id } = await params;
    const body = await req.json();
    await connectDB();
    
    const updatedProject = await Project.findByIdAndUpdate(id, body, {
      new: true, // Devuelve el documento modificado
      runValidators: true, // Corre las validaciones de Mongoose en actuaizaciones
    });

    if (!updatedProject) {
      return NextResponse.json({ error: "Proyecto no encontrado" }, { status: 404 });
    }

    return NextResponse.json(updatedProject, { status: 200 });
  } catch (error: any) {
    console.error("PUT /api/projects/[id] Error:", error);
    return NextResponse.json({ error: "Error al actualizar", details: error.message }, { status: 400 });
  }
}

// DELETE /api/projects/:id → Borrar un proyecto
export async function DELETE(req: NextRequest, { params }: RouteParams) {
  const auth = requireAdmin(req);
  if (auth) return auth;
  try {
    const { id } = await params;
    await connectDB();
    
    const deletedProject = await Project.findByIdAndDelete(id);
    if (!deletedProject) {
      return NextResponse.json({ error: "Proyecto no encontrado" }, { status: 404 });
    }

    return NextResponse.json({ message: "Proyecto eliminado exitosamente" }, { status: 200 });
  } catch (error: any) {
    console.error("DELETE /api/projects/[id] Error:", error);
    return NextResponse.json({ error: "Error al eliminar", details: error.message }, { status: 500 });
  }
}

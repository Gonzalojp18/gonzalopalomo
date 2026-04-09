import mongoose, { Schema, Document } from 'mongoose';

export interface IProject extends Document {
  name: string;
  details?: string;
  story?: string;
  client?: string;
  year: string;
  tags: string[];
  description: string;
  coverImage?: string;
  galleryImages?: string[];
  liveUrl?: string;
  repoUrl?: string;
  order: number;
  featured: boolean;
  special: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const ProjectSchema: Schema = new Schema(
  {
    name: { type: String, required: true },
    details: { type: String, required: false },
    story: { type: String, required: false },
    client: { type: String, required: false },
    year: { type: String, required: true },
    tags: { type: [String], required: true },
    description: { type: String, required: true },
    coverImage: { type: String, required: false },
    galleryImages: { type: [String], default: [] },
    liveUrl: { type: String, required: false },
    repoUrl: { type: String, required: false },
    order: { type: Number, default: 0 },
    featured: { type: Boolean, default: false },
    special: { type: Boolean, default: false },
  },
  {
    timestamps: true,
  }
);

// En desarrollo, Next.js HMR re-evalúa módulos pero mongoose.models persiste,
// causando que el modelo viejo (sin nuevos campos) quede cacheado.
// Forzamos recompilación en dev; en producción el proceso arranca limpio.
if (process.env.NODE_ENV !== 'production') {
  delete (mongoose.models as Record<string, unknown>)['Project'];
}

const ProjectModel: mongoose.Model<IProject> =
  (mongoose.models['Project'] as mongoose.Model<IProject>) ||
  mongoose.model<IProject>('Project', ProjectSchema);

export default ProjectModel;

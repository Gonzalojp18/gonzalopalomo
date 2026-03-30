import mongoose, { Schema, Document } from 'mongoose';

export interface IProject extends Document {
  name: string;
  client?: string;
  year: string;
  tags: string[];
  description: string;
  coverImage?: string;
  liveUrl?: string;
  order: number;
  featured: boolean;
  special: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const ProjectSchema: Schema = new Schema(
  {
    name: { type: String, required: true },
    client: { type: String, required: false },
    year: { type: String, required: true },
    tags: { type: [String], required: true },
    description: { type: String, required: true },
    coverImage: { type: String, required: false },
    liveUrl: { type: String, required: false },
    order: { type: Number, default: 0 },
    featured: { type: Boolean, default: false },
    special: { type: Boolean, default: false },
  },
  {
    timestamps: true,
  }
);

// Mongoose model instance is created only once.
export default mongoose.models.Project || mongoose.model<IProject>('Project', ProjectSchema);

import mongoose, { Schema, Document } from 'mongoose';

export type ProjectType =
  | 'Desarrollo Web'
  | 'App Mobile'
  | 'Diseño'
  | 'Asesoría'
  | 'Creación de Producto'
  | 'Otros';

export interface IContact extends Document {
  firstName: string;
  lastName: string;
  phone: string;
  projectType: ProjectType;
  message: string;
  status: 'nuevo' | 'visto' | 'respondido';
  createdAt: Date;
  updatedAt: Date;
}

const ContactSchema: Schema = new Schema(
  {
    firstName:   { type: String, required: true },
    lastName:    { type: String, required: true },
    phone:       { type: String, required: true },
    projectType: { type: String, required: true },
    message:     { type: String, required: true },
    status:      { type: String, default: 'nuevo', enum: ['nuevo', 'visto', 'respondido'] },
  },
  { timestamps: true }
);

export default mongoose.models.Contact ||
  mongoose.model<IContact>('Contact', ContactSchema);

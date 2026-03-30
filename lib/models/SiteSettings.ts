import mongoose, { Schema, Document } from 'mongoose';

export interface ISiteSettings extends Document {
  key: string;
  hobbyCaption: string;
  updatedAt: Date;
}

const SiteSettingsSchema: Schema = new Schema(
  {
    key: { type: String, default: 'main', unique: true },
    hobbyCaption: { type: String, default: '' },
  },
  { timestamps: true }
);

if (process.env.NODE_ENV !== 'production') {
  delete (mongoose.models as Record<string, unknown>)['SiteSettings'];
}

const SiteSettingsModel: mongoose.Model<ISiteSettings> =
  (mongoose.models['SiteSettings'] as mongoose.Model<ISiteSettings>) ||
  mongoose.model<ISiteSettings>('SiteSettings', SiteSettingsSchema);

export default SiteSettingsModel;

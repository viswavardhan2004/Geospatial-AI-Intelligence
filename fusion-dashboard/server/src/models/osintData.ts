import mongoose, { Schema, Document } from 'mongoose';

export interface IOSINTData extends Document {
  source: 'mongodb' | 's3' | 'manual';
  title: string;
  description: string;
  latitude: number;
  longitude: number;
  category: 'social_media' | 'news' | 'public_records' | 'other';
  timestamp: Date;
  metadata: Record<string, any>;
  createdAt: Date;
  updatedAt: Date;
}

const OSINTDataSchema: Schema = new Schema(
  {
    source: { type: String, enum: ['mongodb', 's3', 'manual'], default: 'manual' },
    title: { type: String, required: true },
    description: { type: String, required: true },
    latitude: { 
      type: Number, 
      required: true, 
      min: -90, 
      max: 90,
      validate: {
        validator: (v: number) => v >= -90 && v <= 90,
        message: 'Latitude must be between -90 and 90'
      }
    },
    longitude: { 
      type: Number, 
      required: true, 
      min: -180, 
      max: 180,
      validate: {
        validator: (v: number) => v >= -180 && v <= 180,
        message: 'Longitude must be between -180 and 180'
      }
    },
    category: { type: String, enum: ['social_media', 'news', 'public_records', 'other'], required: true },
    timestamp: { type: Date, default: Date.now },
    metadata: { type: Schema.Types.Mixed, default: {} },
  },
  { timestamps: true }
);

export default mongoose.model<IOSINTData>('OSINTData', OSINTDataSchema);

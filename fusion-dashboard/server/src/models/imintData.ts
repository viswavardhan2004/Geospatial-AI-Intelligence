import mongoose, { Schema, Document } from 'mongoose';

export interface IIMINTData extends Document {
  imageId: string;
  s3Key: string;
  s3Url: string;
  thumbnailUrl: string;
  latitude: number;
  longitude: number;
  captureDate: Date;
  source: 'satellite' | 'drone' | 'ground';
  resolution: string;
  fileSize: number;
  dimensions: {
    width: number;
    height: number;
  };
  metadata: Record<string, any>;
  createdAt: Date;
  updatedAt: Date;
}

const IMINTDataSchema: Schema = new Schema(
  {
    imageId: { type: String, required: true, unique: true },
    s3Key: { type: String, required: true },
    s3Url: { type: String, required: true },
    thumbnailUrl: { type: String },
    latitude: { type: Number, required: true },
    longitude: { type: Number, required: true },
    captureDate: { type: Date, default: Date.now },
    source: { type: String, enum: ['satellite', 'drone', 'ground'], required: true },
    resolution: { type: String },
    fileSize: { type: Number },
    dimensions: {
      width: { type: Number },
      height: { type: Number },
    },
    metadata: { type: Schema.Types.Mixed, default: {} },
  },
  { timestamps: true }
);

export default mongoose.model<IIMINTData>('IMINTData', IMINTDataSchema);

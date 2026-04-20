import mongoose, { Schema, Document } from 'mongoose';

export interface IHUMINTData extends Document {
  reportId: string;
  fieldAgent: string;
  reportType: string;
  latitude: number;
  longitude: number;
  description: string;
  reliability: number;
  timestamp: Date;
  attachments: string[];
  metadata: Record<string, any>;
  createdAt: Date;
  updatedAt: Date;
}

const HUMINTDataSchema: Schema = new Schema(
  {
    reportId: { type: String, required: true, unique: true },
    fieldAgent: { type: String, required: true },
    reportType: { type: String, required: true },
    latitude: { type: Number, required: true },
    longitude: { type: Number, required: true },
    description: { type: String, required: true },
    reliability: { type: Number, min: 1, max: 5, required: true },
    timestamp: { type: Date, default: Date.now },
    attachments: [{ type: String }],
    metadata: { type: Schema.Types.Mixed, default: {} },
  },
  { timestamps: true }
);

export default mongoose.model<IHUMINTData>('HUMINTData', HUMINTDataSchema);

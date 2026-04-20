export type IntelType = 'OSINT' | 'HUMINT' | 'IMINT';

export interface GeoJSONPoint {
  type: 'Point';
  coordinates: [number, number]; // [lng, lat]
}

export interface IntelligenceFeature {
  type: 'Feature';
  geometry: GeoJSONPoint;
  properties: {
    type: IntelType;
    id: string;
    title: string;
    description: string;
    timestamp: string;
    category?: string;
    reliability?: number;
    imageUrl?: string;
    metadata: any;
  };
}

export interface IntelligenceCollection {
  type: 'FeatureCollection';
  features: IntelligenceFeature[];
}

import mongoose from 'mongoose';
import dotenv from 'dotenv';
import OSINTData from '../models/osintData';
import HUMINTData from '../models/humintData';
import IMINTData from '../models/imintData';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/intelligence_fusion';

const seedData = async () => {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB for seeding...');

    // Clear existing data
    await OSINTData.deleteMany({});
    await HUMINTData.deleteMany({});
    await IMINTData.deleteMany({});

    // Seed OSINT
    await OSINTData.create([
      {
        title: 'Social Media Activity Spike',
        description: 'Increased posting frequency detected in target area',
        latitude: 40.7128,
        longitude: -74.0060,
        category: 'social_media',
        source: 'manual',
        metadata: { platform: 'Twitter', mentions: 145 }
      },
      {
        title: 'News Report: Port Strike',
        description: 'Local news reporting potential labor strike at shipping port',
        latitude: 34.0522,
        longitude: -118.2437,
        category: 'news',
        source: 'mongodb'
      }
    ]);

    // Seed HUMINT
    await HUMINTData.create([
      {
        reportId: 'RPT001',
        fieldAgent: 'Agent_Smith',
        reportType: 'Observation',
        latitude: 40.7589,
        longitude: -73.9851,
        description: 'Suspicious activity observed near warehouse 4',
        reliability: 4
      }
    ]);

    // Seed IMINT
    await IMINTData.create([
      {
        imageId: 'IMG001',
        s3Key: 'imint/original/sample.jpg',
        s3Url: 'https://via.placeholder.com/800',
        thumbnailUrl: 'https://via.placeholder.com/300',
        latitude: 51.505,
        longitude: -0.09,
        source: 'satellite',
        resolution: '0.5m',
        dimensions: { width: 1920, height: 1080 }
      }
    ]);

    console.log('Seeding completed successfully');
    process.exit(0);
  } catch (error) {
    console.error('Seeding failed:', error);
    process.exit(1);
  }
};

seedData();

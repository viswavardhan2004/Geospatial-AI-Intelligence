import { Router } from 'express';
import OSINTData from '../models/osintData';
import HUMINTData from '../models/humintData';
import IMINTData from '../models/imintData';

const router = Router();

// GET /api/intelligence/unified
router.get('/unified', async (req, res) => {
  try {
    const { minLat, maxLat, minLng, maxLng, types } = req.query;
    
    const geoQuery: any = {};
    if (minLat && maxLat && minLng && maxLng) {
      geoQuery.latitude = { $gte: Number(minLat), $lte: Number(maxLat) };
      geoQuery.longitude = { $gte: Number(minLng), $lte: Number(maxLng) };
    }

    const typeFilter = types ? (types as string).split(',') : ['OSINT', 'HUMINT', 'IMINT'];
    
    const promises: Promise<any>[] = [];

    if (typeFilter.includes('OSINT')) {
      promises.push(OSINTData.find(geoQuery).then(data => data.map(d => ({
        type: 'Feature',
        geometry: { type: 'Point', coordinates: [d.longitude, d.latitude] },
        properties: {
          type: 'OSINT',
          id: d._id,
          title: d.title,
          description: d.description,
          timestamp: d.timestamp,
          category: d.category,
          metadata: d.metadata
        }
      }))));
    }

    if (typeFilter.includes('HUMINT')) {
      promises.push(HUMINTData.find(geoQuery).then(data => data.map(d => ({
        type: 'Feature',
        geometry: { type: 'Point', coordinates: [d.longitude, d.latitude] },
        properties: {
          type: 'HUMINT',
          id: d._id,
          title: `Report: ${d.reportId}`,
          description: d.description,
          timestamp: d.timestamp,
          reliability: d.reliability,
          metadata: d.metadata
        }
      }))));
    }

    if (typeFilter.includes('IMINT')) {
      promises.push(IMINTData.find(geoQuery).then(data => data.map(d => ({
        type: 'Feature',
        geometry: { type: 'Point', coordinates: [d.longitude, d.latitude] },
        properties: {
          type: 'IMINT',
          id: d._id,
          title: `Image: ${d.source}`,
          description: `Resolution: ${d.resolution || 'N/A'}`,
          timestamp: d.captureDate,
          imageUrl: d.thumbnailUrl,
          metadata: d.metadata
        }
      }))));
    }

    const results = await Promise.all(promises);
    const features = results.flat();

    res.json({
      type: 'FeatureCollection',
      features
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

export default router;

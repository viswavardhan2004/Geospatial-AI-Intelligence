import { Router } from 'express';
import OSINTData from '../models/osintData';

const router = Router();

// POST /api/osint/ingest
router.post('/ingest', async (req, res) => {
  try {
    const data = req.body;
    const osint = new OSINTData(data);
    await osint.save();
    res.status(201).json(osint);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

// GET /api/osint/all
router.get('/all', async (req, res) => {
  try {
    const { page = 1, limit = 10, category, dateFrom, dateTo } = req.query;
    const query: any = {};
    if (category) query.category = category;
    if (dateFrom || dateTo) {
      query.timestamp = {};
      if (dateFrom) query.timestamp.$gte = new Date(dateFrom as string);
      if (dateTo) query.timestamp.$lte = new Date(dateTo as string);
    }

    const data = await OSINTData.find(query)
      .limit(Number(limit))
      .skip((Number(page) - 1) * Number(limit))
      .sort({ createdAt: -1 });

    const total = await OSINTData.countDocuments(query);

    res.json({
      data,
      total,
      pages: Math.ceil(total / Number(limit)),
      currentPage: Number(page),
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// POST /api/osint/sync-s3
router.post('/sync-s3', async (req, res) => {
  // Mock implementation for triggering S3 sync
  // In a real app, this would use listS3Objects and parse JSON files
  res.json({ message: 'Sync process initiated' });
});

export default router;

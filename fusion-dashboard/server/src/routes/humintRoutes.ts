import { Router } from 'express';
import multer from 'multer';
import Papa from 'papaparse';
import * as xlsx from 'xlsx';
import HUMINTData from '../models/humintData';

const router = Router();
const upload = multer({ storage: multer.memoryStorage() });

// POST /api/humint/upload
router.post('/upload', upload.single('file'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    let results: any[] = [];
    const fileExtension = req.file.originalname.split('.').pop()?.toLowerCase();

    if (fileExtension === 'csv') {
      const csvData = req.file.buffer.toString();
      const parsed = Papa.parse(csvData, { header: true, skipEmptyLines: true });
      results = parsed.data;
    } else if (fileExtension === 'xlsx' || fileExtension === 'xls') {
      const workbook = xlsx.read(req.file.buffer, { type: 'buffer' });
      const firstSheetName = workbook.SheetNames[0];
      const worksheet = workbook.Sheets[firstSheetName];
      results = xlsx.utils.sheet_to_json(worksheet);
    } else if (fileExtension === 'json') {
      results = JSON.parse(req.file.buffer.toString());
      if (!Array.isArray(results)) results = [results];
    } else {
      return res.status(400).json({ error: 'Unsupported file format' });
    }

    const validRows: any[] = [];
    const invalidRows: any[] = [];

    for (const row of results) {
      // Map common field names
      const lat = row.latitude || row.lat;
      const lng = row.longitude || row.lng || row.long;
      const desc = row.description || row.desc;
      const id = row.reportId || row.id || `R-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`;

      if (lat && lng && desc) {
        validRows.push({
          reportId: id,
          fieldAgent: row.fieldAgent || 'Unknown',
          reportType: row.reportType || 'General',
          latitude: Number(lat),
          longitude: Number(lng),
          description: desc,
          reliability: Number(row.reliability) || 3,
          timestamp: row.timestamp ? new Date(row.timestamp) : new Date(),
          metadata: row,
        });
      } else {
        invalidRows.push(row);
      }
    }

    if (validRows.length > 0) {
      await HUMINTData.insertMany(validRows, { ordered: false });
    }

    res.json({
      success: true,
      inserted: validRows.length,
      failed: invalidRows.length,
      errors: invalidRows.length > 0 ? 'Some rows were invalid and skipped' : null,
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/humint/all
router.get('/all', async (req, res) => {
  try {
    const { page = 1, limit = 10, reliability, dateFrom, dateTo } = req.query;
    const query: any = {};
    if (reliability) query.reliability = Number(reliability);
    if (dateFrom || dateTo) {
      query.timestamp = {};
      if (dateFrom) query.timestamp.$gte = new Date(dateFrom as string);
      if (dateTo) query.timestamp.$lte = new Date(dateTo as string);
    }

    const data = await HUMINTData.find(query)
      .limit(Number(limit))
      .skip((Number(page) - 1) * Number(limit))
      .sort({ createdAt: -1 });

    const total = await HUMINTData.countDocuments(query);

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

export default router;

import { Router } from 'express';
import multer from 'multer';
import sharp from 'sharp';
import { v4 as uuidv4 } from 'uuid';
import IMINTData from '../models/imintData';
import { uploadToS3, getSignedUrl } from '../middleware/s3Middleware';

const router = Router();
const upload = multer({ storage: multer.memoryStorage() });

// POST /api/imint/upload
router.post('/upload', upload.array('images'), async (req, res) => {
  try {
    const files = req.files as Express.Multer.File[];
    if (!files || files.length === 0) {
      return res.status(400).json({ error: 'No images uploaded' });
    }

    const results = [];

    for (const file of files) {
      const imageId = uuidv4();
      
      // Create thumbnail
      const thumbnailBuffer = await sharp(file.buffer)
        .resize(300, 300, { fit: 'cover' })
        .toBuffer();

      // Upload original to S3
      const uploadResult = await uploadToS3(file, 'imint/original');
      
      // Upload thumbnail to S3
      const thumbFile = {
        ...file,
        buffer: thumbnailBuffer,
        originalname: `thumb-${file.originalname}`,
      } as Express.Multer.File;
      const thumbResult = await uploadToS3(thumbFile, 'imint/thumbnails');

      // Metadata extraction (simple version)
      const metadata = await sharp(file.buffer).metadata();

      const imint = new IMINTData({
        imageId,
        s3Key: uploadResult.Key,
        s3Url: uploadResult.Location,
        thumbnailUrl: thumbResult.Location,
        latitude: req.body.latitude ? Number(req.body.latitude) : 0, // Fallback if no EXIF
        longitude: req.body.longitude ? Number(req.body.longitude) : 0,
        captureDate: new Date(),
        source: req.body.source || 'ground',
        fileSize: file.size,
        dimensions: {
          width: metadata.width,
          height: metadata.height,
        },
        metadata: {
          format: metadata.format,
          hasAlpha: metadata.hasAlpha,
        },
      });

      await imint.save();
      results.push(imint);
    }

    res.status(201).json(results);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/imint/all
router.get('/all', async (req, res) => {
  try {
    const { page = 1, limit = 10, source } = req.query;
    const query: any = {};
    if (source) query.source = source;

    const data = await IMINTData.find(query)
      .limit(Number(limit))
      .skip((Number(page) - 1) * Number(limit))
      .sort({ createdAt: -1 });

    const total = await IMINTData.countDocuments(query);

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

// GET /api/imint/image/:id
router.get('/image/:id', async (req, res) => {
  try {
    const imint = await IMINTData.findById(req.params.id);
    if (!imint) return res.status(404).json({ error: 'Image not found' });

    const signedUrl = getSignedUrl(imint.s3Key);
    res.json({ ...imint.toObject(), signedUrl });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

export default router;

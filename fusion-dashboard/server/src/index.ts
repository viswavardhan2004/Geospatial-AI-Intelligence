import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import helmet from 'helmet';
import mongoose from 'mongoose';
import { createServer } from 'http';
import { Server } from 'socket.io';

// Routes
import osintRoutes from './routes/osintRoutes';
import humintRoutes from './routes/humintRoutes';
import imintRoutes from './routes/imintRoutes';
import intelligenceRoutes from './routes/intelligenceRoutes';

dotenv.config();

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: process.env.CORS_ORIGIN || '*',
    methods: ['GET', 'POST'],
  },
});

const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/intelligence_fusion';

// Middleware
app.use(helmet({
  contentSecurityPolicy: false, // For image previews
}));
app.use(cors({
  origin: process.env.CORS_ORIGIN || '*',
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Socket.io
io.on('connection', (socket) => {
  console.log('User connected:', socket.id);
  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });
});

// Routes
app.use('/api/osint', osintRoutes);
app.use('/api/humint', humintRoutes);
app.use('/api/imint', imintRoutes);
app.use('/api/intelligence', intelligenceRoutes);

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Database Connection
mongoose
  .connect(MONGODB_URI)
  .then(() => {
    console.log('Connected to MongoDB');
    httpServer.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err);
  });

export { io };

import express, { Express } from 'express';
import { createServer } from 'http';
import { Server as SocketIOServer } from 'socket.io';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import {
  createObject,
  getAllObjects,
  getObjectById,
  deleteObject,
  upload,
} from './controllers/object.controller';

dotenv.config();

const app: Express = express();
const httpServer = createServer(app);
const io = new SocketIOServer(httpServer, {
  cors: {
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    methods: ['GET', 'POST', 'DELETE'],
  },
});

const PORT = process.env.PORT || 3001;
const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  throw new Error('MONGODB_URI environment variable is required');
}

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Database connection
mongoose
  .connect(MONGODB_URI)
  .then(() => console.log('[ ] Connected to MongoDB'))
  .catch((err) => console.error('[ ] MongoDB connection error:', err));

// Socket.IO connection handler
io.on('connection', (socket) => {
  console.log(`[ ] Client connected: ${socket.id}`);

  socket.on('disconnect', () => {
    console.log(`[ ] Client disconnected: ${socket.id}`);
  });
});

// Export io for use in routes
export { io };

// API Routes
app.post('/api/objects', upload.single('image'), createObject);
app.get('/api/objects', getAllObjects);
app.get('/api/objects/:id', getObjectById);
app.delete('/api/objects/:id', deleteObject);

// Health check
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

httpServer.listen(PORT, () => {
  console.log(`[ ] API server running on port ${PORT}`);
});

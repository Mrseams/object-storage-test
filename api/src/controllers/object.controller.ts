import { Request, Response } from 'express';
import { ObjectService } from '../services/object.service';
import multer from 'multer';
import { io } from '../server';

const storage = multer.memoryStorage();
export const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
  fileFilter: (req, file, cb) => {
    const allowedMimes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
    if (allowedMimes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Invalid file type. Only images are allowed.'));
    }
  },
});

const objectService = new ObjectService();

export const createObject = async (req: Request, res: Response) => {
  try {
    if (!req.file) {
      res.status(400).json({ error: 'No file uploaded' });
      return;
    }

    const { name, description } = req.body;

    if (!name || !description) {
      res.status(400).json({ error: 'Name and description are required' });
      return;
    }

    const object = await objectService.createObject(name, description, req.file);
    // Broadcast to all connected clients
    io.emit('object:created', {
      type: 'object:created',
      data: object,
    });
    res.status(201).json(object);
  } catch (error) {
    console.error('Create object error:', error);
    res.status(500).json({
      error: error instanceof Error ? error.message : 'Internal server error',
    });
  }
};

export const getAllObjects = async (req: Request, res: Response) => {
  try {
    const objects = await objectService.getAllObjects();
    res.status(200).json(objects);
  } catch (error) {
    res.status(500).json({
      error: error instanceof Error ? error.message : 'Internal server error',
    });
  }
};

export const getObjectById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const object = await objectService.getObjectById(id);

    if (!object) {
      res.status(404).json({ error: 'Object not found' });
      return;
    }

    res.status(200).json(object);
  } catch (error) {
    res.status(500).json({
      error: error instanceof Error ? error.message : 'Internal server error',
    });
  }
};

export const deleteObject = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await objectService.deleteObject(id);
    // Broadcast to all connected clients
    io.emit('object:deleted', {
      type: 'object:deleted',
      id,
    });
    res.status(200).json({ message: 'Object deleted successfully' });
  } catch (error) {
     console.error('Delete object error:', error);
    res.status(500).json({
      error: error instanceof Error ? error.message : 'Internal server error',
    });
  }
};

import { ObjectModel, IObject } from '../schemas/object.schema';
import { put, del } from '@vercel/blob';
import { v4 as uuidv4 } from 'uuid';

export class ObjectService {
  async createObject(
    name: string,
    description: string,
    file: Express.Multer.File,
  ): Promise<IObject> {
    try {
      // Upload to Vercel Blob
      const filename = `${uuidv4()}-${Date.now()}`;
      const blob = await put(filename, file.buffer, {
        access: 'public',
        contentType: file.mimetype,
      });

      // Save to MongoDB
      const object = new ObjectModel({
        name,
        description,
        image_url: blob.url,
      });

      await object.save();
      return object;
    } catch (error) {
      throw new Error(`Failed to create object: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  async getAllObjects(): Promise<IObject[]> {
    try {
      return await ObjectModel.find().sort({ created_at: -1 }).exec();
    } catch (error) {
      throw new Error(`Failed to fetch objects: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  async getObjectById(id: string): Promise<IObject | null> {
    try {
      return await ObjectModel.findById(id).exec();
    } catch (error) {
      throw new Error(`Failed to fetch object: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  async deleteObject(id: string): Promise<void> {
    try {
      const object = await ObjectModel.findById(id).exec();
      if (!object) {
        throw new Error('Object not found');
      }

      // Extract filename from blob URL for deletion
      const url = new URL(object.image_url);
      const pathname = url.pathname;
      const filename = pathname.split('/').pop();

      if (filename) {
        await del(filename);
      }

      await ObjectModel.findByIdAndDelete(id).exec();
    } catch (error) {
      throw new Error(`Failed to delete object: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }
}

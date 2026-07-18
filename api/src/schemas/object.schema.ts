import mongoose, { Schema, Document } from 'mongoose';

export interface IObject extends Document {
  _id: mongoose.Types.ObjectId;
  name: string;
  description: string;
  image_url: string;
  created_at: Date;
  updated_at: Date;
}

const ObjectSchema = new Schema<IObject>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 1,
      maxlength: 255,
    },
    description: {
      type: String,
      required: true,
      trim: true,
      minlength: 1,
      maxlength: 1000,
    },
    image_url: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: {
      createdAt: 'created_at',
      updatedAt: 'updated_at',
    },
  },
);

export const ObjectModel = mongoose.model<IObject>('Object', ObjectSchema);

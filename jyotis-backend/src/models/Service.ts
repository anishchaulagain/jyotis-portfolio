import mongoose, { Schema, Document } from 'mongoose';

export interface ISubService {
  title: string;
  nepaliTitle?: string;
  category?: string;
  description?: string;
  price?: number;
  image?: string;
  duration?: string;
  location?: string;
  participants?: string;
  featured?: boolean;
}

export interface IService extends Document {
  title: string;
  description: string;
  icon?: string;
  children: ISubService[];
}

const SubServiceSchema: Schema = new Schema({
  title: { type: String, required: true },
  nepaliTitle: { type: String },
  category: { type: String },
  description: { type: String },
  price: { type: Number },
  image: { type: String },
  duration: { type: String },
  location: { type: String },
  participants: { type: String },
  featured: { type: Boolean, default: false },
});

const ServiceSchema: Schema = new Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  icon: { type: String },
  children: [SubServiceSchema],
}, {
  timestamps: true,
});

export default mongoose.model<IService>('Service', ServiceSchema);

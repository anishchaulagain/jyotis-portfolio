import mongoose, { Schema, Document } from 'mongoose';

export interface ISubService {
  name: string;
  description?: string;
  price?: number;
  image?: string;
}

export interface IService extends Document {
  title: string;
  description: string;
  icon?: string;
  children: ISubService[];
}

const SubServiceSchema: Schema = new Schema({
  name: { type: String, required: true },
  description: { type: String },
  price: { type: Number },
  image: { type: String },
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

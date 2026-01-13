import mongoose from 'mongoose';
import { IClicks } from '../types';

const clicksSchema = new mongoose.Schema<IClicks>({
  urlId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Url',
  },
 createdAt: {
    type: Date,
    default: Date.now,
  },
  ipAddress: {
    type: String,
  },
});

export const Clicks = mongoose.model<IClicks>('Clicks', clicksSchema);

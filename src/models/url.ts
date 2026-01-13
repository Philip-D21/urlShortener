import mongoose from 'mongoose';
import { IUrl } from '../types';

const urlSchema = new mongoose.Schema<IUrl>({
  shortUrl: {
    type: String,
    required: [true, "Please provide short Url"]
  },
  longUrl: {
    type: String,
    required: [true,"Please provide long url"] 
  },
  
  shortId:{
     type: String,
     required: [true, 'Please provide the short id']
  },
  clicks:{
    type: Number,
    default: 0,
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  }, 
  customUrl: {
    type: String,
    unique: true,
    sparse: true,
  },
}, { timestamps: true }
);

export const Url = mongoose.model<IUrl>('Url', urlSchema);

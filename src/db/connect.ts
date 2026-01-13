import mongoose from 'mongoose';
import * as dotenv from 'dotenv';

dotenv.config();

export const connect = async (url: string): Promise<void> => {
  try {
    await mongoose.connect(url);
    console.log('MongoDB connected successfully');
  } catch (error) {
    console.error('MongoDB connection error:', error);
    throw error;
  }
};
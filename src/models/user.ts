import mongoose from 'mongoose';
import validator from 'validator';
import { IUser } from '../types';

const userSchema = new mongoose.Schema<IUser>({
  username: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    unique: true,
    required: [true, 'Please provide email'],
    validate: {
      validator: (value: string) => validator.isEmail(value),
      message: 'Please provide a valid email',
    },
  },
  password: {
    type: String,
    required: true,
  }
}, { timestamps: true }
);

export const User = mongoose.model<IUser>('User', userSchema);

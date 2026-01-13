import { Request } from 'express';
import { Document, Types } from 'mongoose';

export interface IUser extends Document {
  _id: string;
  username: string;
  email: string;
  password: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface IUrl extends Document {
  _id: string;
  shortUrl: string;
  longUrl: string;
  shortId: string;
  clicks: number;
  userId: Types.ObjectId;
  customUrl?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface IClicks extends Document {
  _id: string;
  urlId: Types.ObjectId;
  createdAt: Date;
  ipAddress?: string;
}

export interface AuthRequest extends Request {
  user?: {
    id: string;
    email: string;
  };
}

export interface CreateUrlRequest extends AuthRequest {
  body: {
    longUrl: string;
    customUrl?: string;
  };
}

export interface RegisterRequest extends Request {
  body: {
    username: string;
    email: string;
    password: string;
  };
}

export interface LoginRequest extends Request {
  body: {
    email: string;
    password: string;
  };
}

import { IUrl } from '../types';
import { Url } from '../models/url';
import validUrl from 'valid-url';
import shortid from 'shortid';
import QRCode from 'qrcode';
import path from 'path';
import fs from 'fs';
import { Types } from 'mongoose';

export class UrlService {
  /**
   * Generate QR code for a short URL
   */
  async generateQRCode(shortId: string): Promise<void> {
    if (!shortId) {
      throw new Error('Please provide the shortId!');
    }

    try {
      const qrCodeDir = path.join(process.cwd(), 'QRCodes');
      
      // Create QRCodes directory if it doesn't exist
      if (!fs.existsSync(qrCodeDir)) {
        fs.mkdirSync(qrCodeDir, { recursive: true });
      }

      const baseUrl = process.env.Base_URL || 'http://localhost:4400';
      await QRCode.toFile(
        path.join(qrCodeDir, `${shortId}.png`),
        `${baseUrl}/${shortId}`,
        {
          errorCorrectionLevel: 'H',
        }
      );
    } catch (error: any) {
      console.error('Error generating QR code:', error);
      throw error;
    }
  }

  /**
   * Create a shortened URL
   */
  async createShortUrl(longUrl: string, userId: string | Types.ObjectId, customUrl?: string): Promise<{ url: IUrl; isNew: boolean }> {
    // Validate URL
    if (!longUrl || !validUrl.isUri(longUrl)) {
      throw new Error('Wrong URL format!');
    }

    // Validate custom URL format if provided
    if (customUrl) {
      // Custom URL should be alphanumeric and hyphens only, 3-20 characters
      const customUrlRegex = /^[a-zA-Z0-9-]{3,20}$/;
      if (!customUrlRegex.test(customUrl)) {
        throw new Error('Custom URL must be 3-20 characters and contain only letters, numbers, and hyphens!');
      }

      // Check if custom URL is already taken
      const existingUrl = await Url.findOne({ customUrl });
      if (existingUrl) {
        throw new Error('Custom URL is already taken!');
      }
    }

    // Check if URL already exists for this user
    let url = await Url.findOne({ longUrl, userId });
    if (url) {
      // Ensure QR code exists for existing URL
      const qrExists = await this.checkQRCodeExists(url.shortId);
      if (!qrExists) {
        await this.generateQRCode(url.shortId);
      }
      return { url, isNew: false };
    }

    // Create new shortened URL
    const shortId = customUrl || shortid.generate();
    const baseUrl = process.env.Base_URL || 'http://localhost:4400';
    const shortUrl = `${baseUrl}/${shortId}`;

    // Check if shortId already exists (race condition protection)
    const existingShortId = await Url.findOne({ shortId });
    if (existingShortId) {
      // If it's a custom URL, we already checked, so this shouldn't happen
      // But for generated shortIds, retry with a new one
      if (!customUrl) {
        const newShortId = shortid.generate();
        url = await Url.create({
          longUrl,
          shortUrl: `${baseUrl}/${newShortId}`,
          shortId: newShortId,
          userId,
          customUrl: undefined,
        });
        await this.generateQRCode(newShortId);
        return { url, isNew: true };
      } else {
        throw new Error('Custom URL is already taken!');
      }
    }

    url = await Url.create({
      longUrl,
      shortUrl,
      shortId,
      userId,
      customUrl: customUrl || undefined,
    });

    await this.generateQRCode(shortId);
    return { url, isNew: true };
  }

  /**
   * Get URL by shortId
   */
  async getUrlByShortId(shortId: string): Promise<IUrl | null> {
    return await Url.findOne({ shortId });
  }

  /**
   * Increment click count for a URL
   */
  async incrementClickCount(shortId: string): Promise<IUrl> {
    const url = await Url.findOne({ shortId });
    if (!url) {
      throw new Error('URL not found');
    }

    url.clicks++;
    await url.save();
    return url;
  }

  /**
   * Get link history for a user
   */
  async getLinkHistoryByUserId(userId: string | Types.ObjectId): Promise<IUrl[]> {
    return await Url.find({ userId });
  }

  /**
   * Get QR code image path
   */
  getQRCodeImagePath(shortId: string): string {
    return path.join(process.cwd(), 'QRCodes', `${shortId}.png`);
  }

  /**
   * Check if QR code exists
   */
  async checkQRCodeExists(shortId: string): Promise<boolean> {
    const qrCodePath = this.getQRCodeImagePath(shortId);
    return fs.existsSync(qrCodePath);
  }
}


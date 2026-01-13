import { Response } from 'express';
import { CreateUrlRequest } from '../types';
import { UrlService } from '../services/urlService';
import path from 'path';
import fs from 'fs';

const urlService = new UrlService();

/**
 * Create a shortened URL
 */
export const createShortenUrl = async (req: CreateUrlRequest, res: Response): Promise<Response> => {
  try {
    const { longUrl, customUrl } = req.body;

    if (!req.user) {
      return res.status(401).json({ message: 'Unauthorized' });
    }

    const { url, isNew } = await urlService.createShortUrl(longUrl, req.user.id, customUrl);

    // Return 201 for newly created URLs, 200 for existing ones
    if (isNew) {
      return res.status(201).json({
        status: 'success',
        message: 'URL shortened successfully',
        data: url,
      });
    }

    return res.status(200).json({
      status: 'ok',
      message: 'URL already exists',
      data: url,
    });
  } catch (error: any) {
    if (error.message === 'Wrong URL format!' || 
        error.message === 'Custom URL is already taken!' ||
        error.message.includes('Custom URL must be')) {
      return res.status(400).json({ message: error.message });
    }
    return res.status(500).json({ message: error.message });
  }
};

/**
 * Handle URL analytics - increment click count
 */
export const handleUrlAnalytics = async (req: CreateUrlRequest, res: Response): Promise<Response> => {
  try {
    const { shortId } = req.params;
    const url = await urlService.incrementClickCount(shortId);
    return res.status(200).json(url);
  } catch (error: any) {
    if (error.message === 'URL not found') {
      return res.status(404).json({ error: error.message });
    }
    console.error('Error handling URL analytics:', error);
    return res.status(500).json({ error: 'An error occurred' });
  }
};

/**
 * Redirect to long URL
 */
export const redirectToLongUrl = async (req: CreateUrlRequest, res: Response): Promise<void | Response> => {
  try {
    const { shortId } = req.params;
    const url = await urlService.getUrlByShortId(shortId);

    if (!url) {
      return res.status(404).json({ message: 'URL not found' });
    }

    // Increment click count
    await urlService.incrementClickCount(shortId);

    // Redirect to long URL
    return res.redirect(url.longUrl);
  } catch (error: any) {
    console.error('Error redirecting:', error);
    return res.status(500).json({ message: 'Internal Server Error' });
  }
};

/**
 * Get QR code image
 */
export const getQRImage = async (req: CreateUrlRequest, res: Response): Promise<Response | void> => {
  try {
    const { shortId } = req.params;

    if (!shortId) {
      return res.status(400).json({ message: 'Please provide the shortId!' });
    }

    const url = await urlService.getUrlByShortId(shortId);
    if (!url) {
      return res.status(400).json({
        message: 'QR code image does not exist for the provided shortId!',
      });
    }

    const qrCodeImagePath = urlService.getQRCodeImagePath(shortId);

    if (!fs.existsSync(qrCodeImagePath)) {
      // Generate QR code if it doesn't exist
      await urlService.generateQRCode(shortId);
    }

    return res.sendFile(qrCodeImagePath, (err) => {
      if (err) {
        console.error('Error sending QR code image:', err);
        return res.status(500).json({ message: 'Failed to send QR code image!' });
      }
    });
  } catch (error: any) {
    return res.status(500).json({ message: error.message });
  }
};

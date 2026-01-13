import morgan from 'morgan';
import { logger } from './logger';

// Create a simple format function since morgan-json types are problematic
const format = (tokens: any, req: any, res: any) => {
  return JSON.stringify({
    method: tokens.method(req, res),
    url: tokens.url(req, res),
    status: tokens.status(req, res),
    contentLength: tokens.res(req, res, 'content-length'),
    responseTime: tokens['response-time'](req, res),
  });
};

export const httpLogger = morgan(format, {
  stream: {
    write: (message: string) => {
      const {
        method,
        url,
        status,
        contentLength,
        responseTime,
      } = JSON.parse(message);

      logger.info('HTTP Access Log', {
        timestamp: new Date().toString(),
        method,
        url,
        status: Number(status),
        contentLength,
        responseTime: Number(responseTime),
      });
    },
  },
});

import multer from 'multer';
import { removeImage } from './upload.js';

export function notFound(req, res) {
  res.status(404).json({ success: false, message: `Route not found: ${req.originalUrl}`, data: null });
}

export async function errorHandler(err, req, res, next) {
  // Do not keep an upload that belongs to a failed request
  await removeImage(req.file?.filename);

  let status = err.status || 500;
  let message = err.message;

  if (err instanceof multer.MulterError) {
    status = 400;
    if (err.code === 'LIMIT_FILE_SIZE') message = 'Image must be 2 MB or smaller';
  } else if (err.name === 'ValidationError') {
    status = 400;
    message = Object.values(err.errors)
      .map((e) => (e.name === 'CastError' ? `${e.path} has an invalid value` : e.message))
      .join(', ');
  } else if (err.name === 'CastError') {
    status = 400;
    message = 'Invalid book ID';
  }

  if (status === 500) {
    console.error(err);
    message = 'Server error';
  }
  res.status(status).json({ success: false, message, data: null });
}
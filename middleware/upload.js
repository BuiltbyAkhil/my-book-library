import multer from 'multer';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const UPLOAD_DIR = path.join(__dirname, '../uploads');
fs.mkdirSync(UPLOAD_DIR, { recursive: true });

const storage = multer.diskStorage({
  destination: UPLOAD_DIR,
  filename: (req, file, cb) =>
    cb(null, `${Date.now()}-${Math.round(Math.random() * 1e9)}${path.extname(file.originalname).toLowerCase()}`)
});

function fileFilter(req, file, cb) {
  const extOk = /\.(jpe?g|png|webp)$/i.test(file.originalname);
  const typeOk = ['image/jpeg', 'image/png', 'image/webp'].includes(file.mimetype);
  if (extOk && typeOk) return cb(null, true);
  const error = new Error('Only jpg, jpeg, png and webp images are allowed');
  error.status = 400;
  cb(error);
}

export async function removeImage(fileName) {
  if (!fileName) return;
  try {
    await fs.promises.unlink(path.join(UPLOAD_DIR, path.basename(fileName)));
  } catch (error) {
    if (error.code !== 'ENOENT') console.error(error);
  }
}

export default multer({ storage, fileFilter, limits: { fileSize: 2 * 1024 * 1024 } });
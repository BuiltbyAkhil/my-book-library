import { Router } from 'express';
import upload from '../middleware/upload.js';
import { createBook } from '../controllers/bookController.js';

const router = Router();

router.post('/', upload.single('coverImage'), createBook);

export default router;
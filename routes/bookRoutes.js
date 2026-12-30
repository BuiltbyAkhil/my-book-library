import { Router } from 'express';
import upload from '../middleware/upload.js';
import { createBook, getBooks, getBook, updateBook } from '../controllers/bookController.js';

const router = Router();

router.post('/', upload.single('coverImage'), createBook);
router.get('/', getBooks);
router.get('/:id', getBook);
router.put('/:id', upload.single('coverImage'), updateBook);

export default router;
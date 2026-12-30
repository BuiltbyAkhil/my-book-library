import { Router } from 'express';
import upload from '../middleware/upload.js';
import { createBook, getBooks, getBook, updateBook, deleteBook } from '../controllers/bookController.js';

const router = Router();

router.post('/', upload.single('coverImage'), createBook);
router.get('/', getBooks);
router.get('/:id', getBook);
router.put('/:id', upload.single('coverImage'), updateBook);
router.delete('/:id', deleteBook);

export default router;
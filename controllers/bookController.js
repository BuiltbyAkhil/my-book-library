import Book from '../models/Book.js';
import { removeImage } from '../middleware/upload.js';

const FIELDS = ['title', 'author', 'genre', 'price', 'publishedYear'];

const asyncHandler = (fn) => (req, res, next) => fn(req, res, next).catch(next);

const pickFields = (body = {}) =>
  Object.fromEntries(FIELDS.filter((f) => body[f] !== undefined).map((f) => [f, body[f]]));

const send = (res, status, message, data = null) =>
  res.status(status).json({ success: status < 400, message, data });

export const createBook = asyncHandler(async (req, res) => {
  if (!req.file) return send(res, 400, 'Cover image is required');
  const book = await Book.create({ ...pickFields(req.body), coverImage: req.file.filename });
  send(res, 201, 'Book added', book);
});

export const getBooks = asyncHandler(async (req, res) => {
  const books = await Book.find().sort({ createdAt: -1 });
  send(res, 200, 'Books fetched', books);
});

export const getBook = asyncHandler(async (req, res) => {
  const book = await Book.findById(req.params.id);
  if (!book) return send(res, 404, 'Book not found');
  send(res, 200, 'Book fetched', book);
});

export const updateBook = asyncHandler(async (req, res) => {
  const book = await Book.findById(req.params.id);
  if (!book) {
    await removeImage(req.file?.filename);
    return send(res, 404, 'Book not found');
  }
  const oldImage = book.coverImage;
  book.set(pickFields(req.body));
  if (req.file) book.coverImage = req.file.filename;
  await book.save();
  if (req.file) await removeImage(oldImage);
  send(res, 200, 'Book updated', book);
});

export const deleteBook = asyncHandler(async (req, res) => {
  const book = await Book.findByIdAndDelete(req.params.id);
  if (!book) return send(res, 404, 'Book not found');
  await removeImage(book.coverImage);
  send(res, 200, 'Book deleted', book);
});
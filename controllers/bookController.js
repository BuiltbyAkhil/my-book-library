import Book from '../models/Book.js';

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
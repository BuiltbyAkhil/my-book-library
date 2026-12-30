# Book Library Manager

A CRUD app to manage books with cover images, built with Node.js, Express, MongoDB (Mongoose), Multer, HTML, CSS and JavaScript, using MVC and ES Modules.

## Features
- Add, view, edit and delete books
- Cover image upload with live preview (jpg, jpeg, png, webp, max 2 MB)
- Old images are removed from disk on update and delete
- Client and server validation with central error handling
- Responsive layout

## Setup
You need Node.js and MongoDB.

1. Run `npm install`
2. Copy `.env.example` to `.env` and set `PORT` and `MONGODB_URI`
3. Run `npm start` (or `npm run dev`)
4. Open http://localhost:3000

## API Endpoints
| Method | Endpoint | Description |
|---|---|---|
| POST | /api/books | Create a book (multipart/form-data) |
| GET | /api/books | Get all books |
| GET | /api/books/:id | Get one book |
| PUT | /api/books/:id | Update a book, cover optional |
| DELETE | /api/books/:id | Delete a book and its image |

Responses use `{ success, message, data }`
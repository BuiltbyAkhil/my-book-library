import mongoose from 'mongoose';

const bookSchema = new mongoose.Schema(
  {
    title: { type: String, required: [true, 'Title is required'], trim: true, minlength: [2, 'Title needs at least 2 characters'] },
    author: { type: String, required: [true, 'Author is required'], trim: true },
    genre: { type: String, required: [true, 'Genre is required'], enum: ['Fiction', 'Science', 'History', 'Tech', 'Other'] },
    price: { type: Number, required: [true, 'Price is required'], min: [0, 'Price must be 0 or greater'] },
    publishedYear: {
      type: Number,
      required: [true, 'Published year is required'],
      min: [1000, 'Year must be 1000 or later'],
      validate: {
        validator: (year) => Number.isInteger(year) && year <= new Date().getFullYear(),
        message: 'Year must be a whole number, not in the future'
      }
    },
    coverImage: String
  },
  { timestamps: true }
);

export default mongoose.model('Book', bookSchema);
import Book from '../models/Book.js';

export async function getAllBooks(req, res) {
    try {
        const books = await Book.find().populate('categorie');
        res.status(200).json(books);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

export async function deleteBook(req, res) {
    try {
        const id = req.params.id;
        const book = await Book.findByIdAndDelete(id);
        if (!book) return res.status(404).json({ error: "Book not found" });
        res.status(200).json(book);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

export async function addBook(req, res) {
    try {
        let bookNew = req.body;
        bookNew = await Book.create(bookNew);
        res.status(201).json(bookNew);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
}

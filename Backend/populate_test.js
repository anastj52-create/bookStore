import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Book from './models/Book.js';
import Categorie from './models/Categorie.js';

dotenv.config();

async function run() {
    try {
        console.log('Connecting to: ' + process.env.DB_URI);
        await mongoose.connect(process.env.DB_URI);
        console.log('✅ Connected to MongoDB');

        // 1. Create a Category
        const cat = await Categorie.create({ name: 'Programming' });
        console.log('✅ Category Created: ' + cat.name + ' (ID: ' + cat._id + ')');

        // 2. Create a Book linked to that Category
        const book = await Book.create({
            title: 'Express Mastery',
            author: 'Antigravity AI',
            price: 29.99,
            published_at: new Date(),
            categorie: cat._id
        });
        console.log('✅ Book Created: ' + book.title);

        // 3. Test the Population (read it back)
        const result = await Book.findById(book._id).populate('categorie');
        console.log('\n--- POPULATED RESULT ---');
        console.log(JSON.stringify(result, null, 2));
        console.log('------------------------\n');

        console.log('Test successful! Now you can check Mongo Express or your API.');
        process.exit(0);
    } catch (err) {
        console.error('❌ Error:', err.message);
        process.exit(1);
    }
}

run();

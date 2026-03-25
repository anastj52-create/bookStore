import mongoose from 'mongoose';

const bookSchema = new mongoose.Schema({
    title: { type: String, required: true },
    author: { type: String, required: true },
    price: { type: Number, required: true },
    published_at:{type:Date,required:true},
    categorie:{type:mongoose.Schema.Types.ObjectId,ref:"Categorie",required:true},
});

const Book = mongoose.model("Book", bookSchema);
export default Book;
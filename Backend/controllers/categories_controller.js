import Categorie from '../models/Categorie.js';

export async function getAllCategories(req, res) {
    try {
        const categories = await Categorie.find();
        res.status(200).json(categories);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

export async function addCategory(req, res) {
    try {
        const category = await Categorie.create(req.body);
        res.status(201).json(category);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
}

export async function deleteCategory(req, res) {
    try {
        const id = req.params.id;
        const category = await Categorie.findByIdAndDelete(id);
        if (!category) return res.status(404).json({ error: "Category not found" });
        res.status(200).json(category);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

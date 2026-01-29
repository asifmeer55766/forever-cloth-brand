const Product = require('../models/ProductModel');

const addproducts = async (req, res) => {
    const { product_name, price, size, quantity, description, category } = req.body;
    const product_img_path = req.file ? req.file.path : null;

    if (!product_img_path || !product_name || !price || !size || !quantity || !description || !category) {
        return res.status(400).json({ message: "All fields including image are required" });
    }

    try {
        const newProduct = new Product({
            product_img_path,
            product_name,
            price,
            size,
            quantity,
            description,
            category
        });

        await newProduct.save();
        res.status(201).json({ message: "Product added successfully", product: newProduct });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error while adding product" });
    }
};

module.exports = { addproducts };

// controllers/productController.js
import { ProductModel } from "../models/productModel.js";
import fs from "fs";
import path from "path";

// Get all products
export const getAllProducts = async (req, res) => {
    try {
        const products = await ProductModel.getAll();
        res.json({ products });
    } catch (error) {
        console.error("Error fetching products:", error);
        res.status(500).json({ message: "Server error fetching products" });
    }
};

// Get a single product by ID
export const getProductById = async (req, res) => {
    try {
        const { id } = req.params;
        const product = await ProductModel.getById(id);

        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }

        res.json({ product });
    } catch (error) {
        console.error("Error fetching product:", error);
        res.status(500).json({ message: "Server error fetching product" });
    }
};

// Create a new product
// Create a new product
export const createProduct = async (req, res) => {
    try {
        const { name, price, description } = req.body;

        // ✅ Handle multiple file fields
        const files = req.files || {};
        const image_url = files.image ? `/uploads/products/${files.image[0].filename}` : null;
        const side_view = files.side_view ? `/uploads/products/${files.side_view[0].filename}` : null;
        const back_view = files.back_view ? `/uploads/products/${files.back_view[0].filename}` : null;

        const newProduct = await ProductModel.create({
            name,
            price,
            description,
            image_url,
            side_view,
            back_view
        });

        res.status(201).json({ message: "✅ Product created", product: newProduct });
    } catch (error) {
        console.error("Error creating product:", error);
        res.status(500).json({ message: "Server error creating product" });
    }
};


// Update a product
// Update a product
export const updateProduct = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, price, description } = req.body;

        const files = req.files || {};
        const image_url = files.image ? `/uploads/products/${files.image[0].filename}` : req.body.image_url;
        const side_view = files.side_view ? `/uploads/products/${files.side_view[0].filename}` : req.body.side_view;
        const back_view = files.back_view ? `/uploads/products/${files.back_view[0].filename}` : req.body.back_view;

        const updatedProduct = await ProductModel.update(id, {
            name,
            price,
            description,
            image_url,
            side_view,
            back_view
        });

        if (!updatedProduct) {
            return res.status(404).json({ message: "Product not found" });
        }

        res.json({ message: "✅ Product updated", product: updatedProduct });
    } catch (error) {
        console.error("Error updating product:", error);
        res.status(500).json({ message: "Server error updating product" });
    }
};


// Delete a product
export const deleteProduct = async (req, res) => {
    try {
        const { id } = req.params;

        // Find the product first to get image URLs
        const product = await ProductModel.getById(id);
        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }

        // Delete from DB
        const deleted = await ProductModel.delete(id);

        // Gather all possible image paths
        const imagePaths = [product.image_url, product.side_view, product.back_view].filter(Boolean);

        // Delete image files from src/uploads/products/
        imagePaths.forEach((imgPath) => {
            try {
                const cleanPath = imgPath.startsWith("/") ? imgPath.slice(1) : imgPath;

                // ✅ FIX: remove extra “src/” prefix
                const filePath = path.join(process.cwd(), cleanPath);

                if (fs.existsSync(filePath)) {
                    fs.unlink(filePath, (err) => {
                        if (err) console.warn("⚠️ Could not delete:", filePath, err.message);
                        else console.log("🧹 Deleted image:", filePath);
                    });
                } else {
                    console.log("ℹ️ File not found, skipping:", filePath);
                }
            } catch (err) {
                console.error("Error deleting file:", err);
            }
        });

        res.json({ message: "✅ Product and its images deleted successfully" });
    } catch (error) {
        console.error("❌ Error deleting product:", error);
        res.status(500).json({ message: "Server error deleting product" });
    }
};



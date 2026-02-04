// routes/productRoutes.js
import express from "express";
import { verifyAdmin } from "../middleware/authMiddleware.js";
import { uploadProductImage } from "../middleware/uploadMiddleware.js";
import {
    getAllProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct,
} from "../controllers/productController.js";

const router = express.Router();

// PUBLIC ROUTES
router.get("/", getAllProducts);
router.get("/:id", getProductById);

// ADMIN ROUTES (require authentication)
// Use uploadProductImage middleware to save in /uploads/products
router.post(
    "/",
    verifyAdmin,
    uploadProductImage.fields([
        { name: "image", maxCount: 1 },      // Front view
        { name: "side_view", maxCount: 1 },  // Side view
        { name: "back_view", maxCount: 1 },  // Back view
    ]),
    createProduct
);

router.put(
    "/:id",
    verifyAdmin,
    uploadProductImage.fields([
        { name: "image", maxCount: 1 },
        { name: "side_view", maxCount: 1 },
        { name: "back_view", maxCount: 1 },
    ]),
    updateProduct
);

router.delete("/:id", verifyAdmin, deleteProduct);

export default router;

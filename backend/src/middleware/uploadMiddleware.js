// middleware/uploadMiddleware.js
import multer from "multer";
import path from "path";
import fs from "fs";
import sharp from "sharp";

// Ensure upload directories exist
const ensureDir = (dir) => {
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
    }
};

// Directories
const productUploadDir = "uploads/products";
const customOrderUploadDir = "uploads/custom_orders";
ensureDir(productUploadDir);
ensureDir(customOrderUploadDir);

// Multer storage factory
const storageFactory = (uploadDir) =>
    multer.diskStorage({
        destination: (req, file, cb) => cb(null, uploadDir),
        filename: (req, file, cb) => {
            const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
            cb(null, uniqueSuffix + path.extname(file.originalname));
        },
    });

// File filter (added .webp)
const imageFileFilter = (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|gif|webp/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);
    if (extname && mimetype) cb(null, true);
    else cb(new Error("Only image files are allowed (jpeg, jpg, png, gif, webp)"));
};

// ✅ Middleware: convert uploaded images to .webp automatically
export const convertToWebP = async (req, res, next) => {
    if (!req.files) return next();

    const processFile = async (file) => {
        try {
            const filePath = file.path;
            const outputFile = filePath.replace(path.extname(filePath), ".webp");

            await sharp(filePath)
                .toFormat("webp")
                .toFile(outputFile);

            fs.unlinkSync(filePath); // delete original
            file.path = outputFile;
            file.filename = path.basename(outputFile);
        } catch (err) {
            console.error("❌ Sharp conversion error:", err);
        }
    };

    const allFiles = Object.values(req.files).flat();
    await Promise.all(allFiles.map(processFile));

    next();
};

// ✅ Multer instances
export const uploadProductImage = multer({
    storage: storageFactory(productUploadDir),
    limits: { fileSize: 5 * 1024 * 1024 },
    fileFilter: imageFileFilter,
});

export const uploadCustomOrderFiles = multer({
    storage: storageFactory(customOrderUploadDir),
    limits: { fileSize: 5 * 1024 * 1024 },
    fileFilter: imageFileFilter,
});


const express = require("express");
const router = express.Router();
const multer = require("multer");

const ownerModel = require("../models/owner-model");
const productModel = require("../models/product-model");

const upload = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: 5 * 1024 * 1024 },
    fileFilter: (req, file, cb) => {
        if (file.mimetype.startsWith("image/")) {
            cb(null, true);
        } else {
            cb(new Error("Please upload an image file"));
        }
    }
});

// Create owner (development only)
if (process.env.NODE_ENV === "development") {
    router.post("/create", async (req, res) => {
        try {
            const owners = await ownerModel.find();

            if (owners.length > 0) {
                return res.status(503).send("Owner already exists");
            }

            const { fullName, email, password } = req.body;

            await ownerModel.create({
                fullName,
                email,
                password
            });

            res.status(201).send("Owner created successfully");
        } catch (error) {
            console.error("Owner creation error:", error);
            res.status(500).send(error.message);
        }
    });
}

// Admin page
router.get("/admin", (req, res) => {
    const success = req.flash("success");
    res.render("createproduct", { success });
});

// Create product
router.post("/products/create", upload.single("image"), async (req, res) => {
    try {
        const {
            name,
            price,
            discount,
            bgColor,
            panelColor,
            textColor
        } = req.body;

        if (!req.file) {
            return res.status(400).send("Please select a product image");
        }

        if (!name || price === undefined || price === "") {
            return res.status(400).send("Product name and price are required");
        }

        await productModel.create({
            image: req.file.buffer,
            imageMimeType: req.file.mimetype,
            name,
            price: Number(price),
            discount: Number(discount) || 0,
            bgColor: bgColor || "#f3f4f6",
            panelColor: panelColor || "#333333",
            textColor: textColor || "#ffffff"
        });

        req.flash("success", "Product created successfully!");
        res.redirect("/shop");
    } catch (error) {
        console.error("Product creation error:", error);
        res.status(500).send("Unable to create product: " + error.message);
    }
});

module.exports = router;
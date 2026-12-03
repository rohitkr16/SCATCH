
const express = require("express");
const router = express.Router();

const upload = require("../config/multer");
const productModel = require("../models/product-model");

// Create product
router.post("/create", upload.single("image"), async (req, res) => {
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

        await productModel.create({
            image: req.file.buffer,
            imageMimeType: req.file.mimetype,
            name: name,
            price: Number(price),
            discount: Number(discount) || 0,
            bgColor: bgColor || "#f3f4f6",
            panelColor: panelColor || "#333333",
            textColor: textColor || "#ffffff"
        });

        req.flash("success", "Product Created Successfully");
        res.redirect("/owners/admin");

    } catch (error) {
        console.error("Product creation error:", error);
        res.status(500).send("Unable to create product");
    }
});

module.exports = router;

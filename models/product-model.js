
const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
    image: {
        type: Buffer,
        required: true
    },
    imageMimeType: {
        type: String,
        default: "image/jpeg"
    },
    name: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    discount: {
        type: Number,
        default: 0
    },
    bgColor: {
        type: String,
        default: "#f3f4f6"
    },
    panelColor: {
        type: String,
        default: "#333333"
    },
    textColor: {
        type: String,
        default: "#ffffff"
    }
});

module.exports = mongoose.model("product", productSchema);

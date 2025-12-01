const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },

    category: { 
        type: String, 
        required: true, 
        index: true 
    },

    price: { 
        type: Number, 
        required: true, 
        min: 0 
    },

    sku: { 
        type: String, 
        required: true,
        unique: true 
    }, // see SKU explanation below
}, { timestamps: true });

const Products = mongoose.model("Products", productSchema);
module.exports = Products;
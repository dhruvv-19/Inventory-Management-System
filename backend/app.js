const express = require("express");
const app = express();
const mongoose = require("mongoose");
const cors = require("cors");

const Products = require("../backend/models/products.js");

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

main()
    .then(() => {
        console.log('Connected!')
    }
    )
    .catch((err) => console.log(err))

async function main() {
    mongoose.connect('mongodb://127.0.0.1:27017/products')
}

// read all products
app.get("/api", async (req, res) => {
    let allProducts = await Products.find();
    res.json(allProducts);
});

// create
app.post("/api", async (req, res) => {
    let { name, price, category, sku } = req.body;
    let newProduct = await Products.create({ name, price, category, sku });
    res.json(newProduct);
});

// update
app.put("/api/edit/:id", async (req, res) => {
    let updated = await Products.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    res.json(updated);
});

// delete
app.delete("/api/:id", async (req, res) => {
    await Products.findByIdAndDelete(req.params.id);
    res.json({ message: "Product deleted" });
});

app.listen(8080, (req, res) => {
    console.log("app is listening on 8080");
});
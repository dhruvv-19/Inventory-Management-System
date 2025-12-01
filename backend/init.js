const mongoose = require("mongoose");
const Products = require("../backend/models/products.js")

main()
    .then(() => {
        console.log('Connected!')}
    )
    .catch((err) => console.log(err))

async function main() {
    mongoose.connect('mongodb://127.0.0.1:27017/products')
}

let initData = [
  { "name": "Wireless Mouse", "category": "Electronics", "price": 599, "sku": "ELEC-001" },
  { "name": "Mechanical Keyboard", "category": "Electronics", "price": 2499, "sku": "ELEC-002" },
  { "name": "USB-C Charger 25W", "category": "Electronics", "price": 899, "sku": "ELEC-003" },
  { "name": "Bluetooth Speaker", "category": "Electronics", "price": 1599, "sku": "ELEC-004" },
  { "name": "LED Monitor 24-inch", "category": "Electronics", "price": 7499, "sku": "ELEC-005" },

  { "name": "Cotton T-Shirt", "category": "Clothing", "price": 499, "sku": "CLOTH-001" },
  { "name": "Blue Jeans", "category": "Clothing", "price": 1299, "sku": "CLOTH-002" },
  { "name": "Hoodie Sweatshirt", "category": "Clothing", "price": 999, "sku": "CLOTH-003" },
  { "name": "Casual Shirt", "category": "Clothing", "price": 899, "sku": "CLOTH-004" },
  { "name": "Track Pants", "category": "Clothing", "price": 799, "sku": "CLOTH-005" },

  { "name": "Cooking Oil 1L", "category": "Grocery", "price": 139, "sku": "GROC-001" },
  { "name": "Basmati Rice 5kg", "category": "Grocery", "price": 489, "sku": "GROC-002" },
  { "name": "Organic Wheat Flour 5kg", "category": "Grocery", "price": 329, "sku": "GROC-003" },
  { "name": "Pasta Pack 500g", "category": "Grocery", "price": 89, "sku": "GROC-004" },
  { "name": "Corn Flakes 1kg", "category": "Grocery", "price": 229, "sku": "GROC-005" },

  { "name": "Shampoo 500ml", "category": "Personal Care", "price": 299, "sku": "PC-001" },
  { "name": "Toothpaste 200g", "category": "Personal Care", "price": 129, "sku": "PC-002" },
  { "name": "Face Wash 150ml", "category": "Personal Care", "price": 179, "sku": "PC-003" },
  { "name": "Hair Oil 250ml", "category": "Personal Care", "price": 149, "sku": "PC-004" },
  { "name": "Body Lotion 300ml", "category": "Personal Care", "price": 199, "sku": "PC-005" },

  { "name": "Notebook A4 Size", "category": "Stationery", "price": 59, "sku": "STAT-001" },
  { "name": "Ball Pen (Pack of 5)", "category": "Stationery", "price": 49, "sku": "STAT-002" },
  { "name": "Highlighter Set", "category": "Stationery", "price": 129, "sku": "STAT-003" },
  { "name": "Desk Organizer", "category": "Stationery", "price": 349, "sku": "STAT-004" },
  { "name": "Whiteboard Markers", "category": "Stationery", "price": 99, "sku": "STAT-005" },

  { "name": "Sports Shoes", "category": "Footwear", "price": 1999, "sku": "FTW-001" },
  { "name": "Leather Sandals", "category": "Footwear", "price": 999, "sku": "FTW-002" },
  { "name": "Running Shoes", "category": "Footwear", "price": 2299, "sku": "FTW-003" },
  { "name": "Flip Flops", "category": "Footwear", "price": 299, "sku": "FTW-004" },
  { "name": "Formal Shoes", "category": "Footwear", "price": 2499, "sku": "FTW-005" }
];

Products.insertMany(initData);
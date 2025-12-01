import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AddProduct() {
    const [productName, setProductName] = useState("");
    const [productPrice, setProductPrice] = useState("");
    const [productCategory, setProductCategory] = useState("");
    const [productSku, setProductSku] = useState("");

    const navigate = useNavigate();

    let handleSubmit = async (e) => {
        e.preventDefault();

        await axios.post("http://localhost:8080/api", {
            name: productName,
            price: productPrice,
            category: productCategory,
            sku: productSku
        });

        alert("Product Created!");
        navigate("/");
    };

    return (
        <div className="min-h-screen bg-gray-900 flex justify-center items-center px-4">

            {/* Card */}
            <div className="bg-gray-800 w-full max-w-lg p-8 rounded-2xl shadow-2xl border border-gray-700">

                <h2 className="text-3xl font-bold text-white text-center mb-6">
                    Add New Product
                </h2>

                <form onSubmit={handleSubmit} className="flex flex-col gap-5">

                    {/* Input */}
                    <input
                        type="text"
                        placeholder="Product Name"
                        className="w-full px-4 py-3 rounded-lg bg-gray-100 text-gray-900
                                   focus:outline-none focus:ring-4 focus:ring-blue-400 transition"
                        required
                        value={productName}
                        onChange={(e) => setProductName(e.target.value)}
                    />

                    <input
                        type="number"
                        placeholder="Price"
                        className="w-full px-4 py-3 rounded-lg bg-gray-100 text-gray-900
                                   focus:outline-none focus:ring-4 focus:ring-blue-400 transition"
                        required
                        value={productPrice}
                        onChange={(e) => setProductPrice(e.target.value)}
                    />

                    <input
                        type="text"
                        placeholder="Category"
                        className="w-full px-4 py-3 rounded-lg bg-gray-100 text-gray-900
                                   focus:outline-none focus:ring-4 focus:ring-blue-400 transition"
                        required
                        value={productCategory}
                        onChange={(e) => setProductCategory(e.target.value)}
                    />

                    <input
                        type="text"
                        placeholder="SKU"
                        className="w-full px-4 py-3 rounded-lg bg-gray-100 text-gray-900
                                   focus:outline-none focus:ring-4 focus:ring-blue-400 transition"
                        required
                        value={productSku}
                        onChange={(e) => setProductSku(e.target.value)}
                    />

                    {/* Button */}
                    <button
                        className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold 
                                   py-3 rounded-xl mt-2 transition transform hover:scale-[1.02]
                                   shadow-lg cursor-pointer"
                    >
                        Add Product
                    </button>
                </form>
            </div>
        </div>
    );
}
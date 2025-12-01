import axios from "axios";
import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

export default function EditProduct() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [productName, setProductName] = useState("");
    const [productPrice, setProductPrice] = useState("");
    const [productCategory, setProductCategory] = useState("");
    const [productSku, setProductSku] = useState("");

    // Fetch existing product details
    useEffect(() => {
        axios.get(`http://localhost:8080/api`)
            .then((res) => {
                const product = res.data.find((p) => p._id === id);
                if (product) {
                    setProductName(product.name);
                    setProductPrice(product.price);
                    setProductCategory(product.category);
                    setProductSku(product.sku);
                }
            })
            .catch((err) => console.log(err));
    }, [id]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        await axios.put(`http://localhost:8080/api/edit/${id}`, {
            name: productName,
            price: productPrice,
            category: productCategory,
            sku: productSku
        });

        alert("Product Updated!");
        navigate("/");
    };

    return (
        <div className="min-h-screen bg-gray-900 flex justify-center items-center px-4">
            <div className="bg-gray-800 w-full max-w-lg p-8 rounded-2xl shadow-2xl border border-gray-700">
                <h2 className="text-3xl font-bold text-white text-center mb-6">
                    Edit Product
                </h2>

                <form onSubmit={handleSubmit} className="flex flex-col gap-5">

                    <input
                        type="text"
                        className="px-4 py-3 rounded-lg bg-gray-100 text-gray-900 focus:ring-4 focus:ring-blue-400"
                        value={productName}
                        required
                        onChange={(e) => setProductName(e.target.value)}
                    />

                    <input
                        type="number"
                        className="px-4 py-3 rounded-lg bg-gray-100 text-gray-900 focus:ring-4 focus:ring-blue-400"
                        value={productPrice}
                        required
                        onChange={(e) => setProductPrice(e.target.value)}
                    />

                    <input
                        type="text"
                        className="px-4 py-3 rounded-lg bg-gray-100 text-gray-900 focus:ring-4 focus:ring-blue-400"
                        value={productCategory}
                        required
                        onChange={(e) => setProductCategory(e.target.value)}
                    />

                    <input
                        type="text"
                        className="px-4 py-3 rounded-lg bg-gray-100 text-gray-900 focus:ring-4 focus:ring-blue-400"
                        value={productSku}
                        required
                        onChange={(e) => setProductSku(e.target.value)}
                    />

                    <button
                        className="bg-blue-600 hover:bg-blue-700 text-white font-semibold 
                                   py-3 rounded-xl mt-2 transition transform hover:scale-[1.02]
                                   shadow-lg cursor-pointer"
                    >
                        Save Changes
                    </button>
                </form>
            </div>
        </div>
    );
}
import axios from "axios";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export default function AllProducts() {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        axios
            .get("http://localhost:8080/api")
            .then((res) => {
                setProducts(res.data);
            })
            .catch((err) => {
                console.log(err);
            });
    }, []);

    let deleteProduct = async (id) => {
        await axios.delete(`http://localhost:8080/api/${id}`);
        setProducts(products.filter((product) => {
            return product._id !== id;
        }));
        alert("Product Deleted!");
    };

    return (
        <div className="min-h-screen bg-gray-900 text-white px-10 py-8">

            {/* Top Bar */}
            <div className="flex justify-between items-center mb-10">
                <h1 className="text-3xl font-bold tracking-wider">Inventory Management</h1>

                <Link
                    to="/add"
                    className="bg-green-600 hover:bg-green-700 transition px-5 py-2.5 rounded-xl text-lg font-semibold shadow-lg"
                >
                    Add Product
                </Link>
            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {products.map((product) => (
                    <div
                        key={product._id}
                        className="bg-gray-800 rounded-xl p-5 border border-gray-700 shadow-xl 
                        hover:scale-[1.02] hover:shadow-2xl hover:border-gray-500 transition"
                    >
                        <h2 className="text-xl font-semibold mb-2">{product.name}</h2>
                        <p className="text-gray-300 text-sm mb-1">
                            <span className="font-medium text-gray-400">Category:</span> {product.category}
                        </p>
                        <p className="text-lg font-bold text-green-400 mb-3">₹{product.price}</p>
                        <Link
                            to={`/edit/${product._id}`}
                            className="w-full bg-blue-600 hover:bg-blue-700 transition px-4 py-2 rounded-lg font-medium block text-center mb-2 shadow-md"
                        >
                            Edit
                        </Link>
                        <button
                            onClick={() => deleteProduct(product._id)}
                            className="w-full bg-red-600 hover:bg-red-700 transition px-4 py-2 rounded-lg font-medium">
                            Delete
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}
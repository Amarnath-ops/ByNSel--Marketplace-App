import { setProducts } from "@/redux/productSlice";
import { db } from "../../firebase.config";
import { deleteDoc, doc } from "firebase/firestore";
import { Delete, Edit, Trash, Trash2 } from "lucide-react";
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import AddProduct from "./SellForm";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

const MyProducts = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    let myProducts = useSelector((store) => store.product.products);
    const userId = useSelector((store) => store.user.currentUser.userId);
    myProducts = myProducts.filter((product) => product.user.userId === userId);
    const handleEdit = (product) => {
        navigate(`/edit-product/${product.id}`);
    };
    const handleDelete = (product) => {
        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!",
        }).then((result) => {
            if (result.isConfirmed) {
                deleteDoc(doc(db, "Products", product.id));
                const uptproduct = myProducts.filter((elem) => elem.id !== product.id);
                dispatch(setProducts(uptproduct));
                Swal.fire({
                    title: "Deleted!",
                    text: "Your file has been deleted.",
                    icon: "success",
                });
            }
        });
    };
    return (
        <>
            <div className="min-h-screen bg-black p-8">
                <div className="max-w-7xl mx-auto">
                    <h1 className="text-2xl font-semibold text-white mb-8">Fresh Recommendations.</h1>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {myProducts?.map((product) => (
                            <div
                                key={product.id}
                                className="bg-slate-50  rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 group"
                            >
                                {/* Image Container */}
                                <div className="relative overflow-hidden h-64 bg-gray-700">
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                                    />
                                </div>

                                {/* Card Content */}
                                <div className="p-6 flex justify-between">
                                    <div>
                                        <h3 className="text-xl font-semibold text-black mb-2 truncate">
                                            {product.productName}
                                        </h3>

                                        <div className="flex flex-col gap-5">
                                            <div>
                                                <p className="text-sm font-semibold text-black">Price : {product.price}$</p>
                                                <p className="text-sm font-semibold text-black mt-2">
                                                    Category : {product.category}
                                                </p>
                                                <p className="text-sm font-semibold text-black mt-2">
                                                    Seller: {product.user.username}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="text-black flex gap-4">
                                        <Edit onClick={() => handleEdit(product)} />
                                        <Trash2 onClick={() => handleDelete(product)} />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </>
    );
};

export default MyProducts;

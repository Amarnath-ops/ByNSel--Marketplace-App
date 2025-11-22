import { doc, updateDoc } from "firebase/firestore";
import React, { useState } from "react";
import axios from "axios";
import { useForm } from "react-hook-form";
import { db } from "../../firebase.config";
import { useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import Processing from "./Processing";
import { EmptyAvatar } from "./utils/UserNot";
import { toast } from "react-toastify";

const EditProduct = () => {
    const [imageURL, setImageURL] = useState(null);
    const [imageloading, setImageLoading] = useState(false);
    const { id } = useParams();
    const currentUser = useSelector((store) => store.user.currentUser);
    let products = useSelector((store) => store.product.products);
    // console.log(products,id)
    products = products.filter((product) => product.id === id);
    console.log(products);
    const navigate = useNavigate();
    const form = useForm({
        mode: "onChange",
        defaultValues: {
            productName: products[0]?.productName,
            category: products[0]?.category,
            price: products[0]?.price,
            description: products[0]?.description,
            image: products[0]?.image,
        },
    });

    const { handleSubmit, register, formState } = form;
    const { errors } = formState;
    const handleSubmitFtn = async (data) => {
        setImageLoading(true);
        let sendData = { ...data, image: await imageURL };
        try {
            await updateDoc(doc(db, "Products", id), {
                ...sendData,
                isSold: false,
                time: new Date().toLocaleString(),
                user: {
                    userId: currentUser.userId,
                    userPhoto: currentUser.photoURL,
                    username: currentUser.username,
                    email: currentUser.email,
                },
            });
            toast.success("Product updated Successfully");
            setImageLoading(false);
            navigate("/myproducts");
        } catch (err) {
            toast.error(err);
        } finally {
            setImageLoading(false);
        }
    };
    const handleUploadImage = async (e) => {
        setImageLoading(true);
        try {
            const file = e.target.files[0];
            if (file) {
                const data = new FormData();
                data.append("file", file);
                data.append("upload_preset", "MyFirstPreset");
                const res = await axios.post("https://api.cloudinary.com/v1_1/douvhhzoh/image/upload", data);
                setImageURL(res.data.url);
                setImageLoading(false);

            }
        } catch (error) {
            console.log(error);
        } finally {
            setImageLoading(false);
        }
    };
    return (
        // Page container
        <div className="bg-black min-h-screen p-4 md:p-8">
            {/* Form Card */}
            <div className="max-w-2xl mx-auto bg-gray-200 p-6 md:p-8 rounded-lg shadow-lg">
                <h2 className="text-2xl font-semibold mb-6 text-black">Edit Product</h2>

                <form onSubmit={handleSubmit(handleSubmitFtn)} noValidate>
                    {/* Main content grid */}
                    <div className="grid grid-cols-2 md:grid-cols-1">
                        {/* Left Column: Image Upload */}
                        <div className="flex flex-col">
                            <label className="mb-2 font-medium text-black">Update Image</label>
                            <div
                                className="grow flex flex-col items-center h-[300px] justify-center p-6 border-2 border-dashed border-black rounded-lg bg-cover bg-center hover:bg-slate-200 cursor-pointer"
                                style={{
                                    backgroundImage: `url(${imageURL || products[0]?.image})`,
                                }}
                            >
                                {" "}
                                {/* Upload Icon */}
                                <div className="w-12 h-12 flex items-center justify-center bg-gray-200 rounded-full mb-3">
                                    <svg
                                        className="w-6 h-6 text-gray-500"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                        xmlns="http://www.w3.org/2000/svg"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"
                                        />
                                    </svg>
                                </div>
                                <p className="font-medium text-blue-600">Upload Image</p>
                                <input
                                    type="file"
                                    className="text-transparent absolute px-20 py-30 "
                                    {...register("image", {
                                        onChange: handleUploadImage,
                                    })}
                                />
                            </div>
                            <div className=" flex justify-center">
                                {errors?.image && <h4 className="text-red-600 font-semibold">{errors.image.message}.</h4>}
                            </div>
                        </div>
                    {/* Right Column: Form Fields */}
                        <div className="flex flex-col space-y-4">
                            {/* Product Name */}
                            <div>
                                <label htmlFor="productName" className="block text-sm font-medium text-gray-700 mb-1">
                                    Product Name
                                </label>
                                <input
                                    type="text"
                                    id="productName"
                                    {...register("productName", {
                                        required: "Product Name is required",
                                        minLength: {
                                            value: 4,
                                            message: "include 4-15 characters",
                                        },
                                        maxLength: {
                                            value: 15,
                                            message: "include be 4-15 characters",
                                        },
                                        validate:(value)=>{
                                            return value.trim()!=="" || "Please enter something"
                                        }
                                    })}
                                    placeholder="Product Name"
                                    className="w-full px-3 py-2 border text-black border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-black"
                                />
                                <div className=" flex justify-center">
                                    {errors?.productName && (
                                        <h4 className="text-red-600 font-semibold text-sm">
                                            {errors.productName.message}.
                                        </h4>
                                    )}
                                </div>
                            </div>

                            {/* Category */}
                            <div>
                                <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-1">
                                    Category
                                </label>
                                <input
                                    type="text"
                                    id="category"
                                    {...register("category", {
                                        required: "Category is required",
                                        minLength: {
                                            value: 6,
                                            message: "Must be 6+ characters",
                                        },
                                        validate:(value)=>{
                                            return value.trim()!=="" || "Please enter something"
                                        }
                                    })}
                                    placeholder="Category"
                                    className="w-full px-3 py-2 border text-black border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-black"
                                />
                                <div className=" flex justify-center">
                                    {errors?.category && (
                                        <h4 className="text-red-600 font-semibold text-sm">{errors.category.message}.</h4>
                                    )}
                                </div>
                            </div>

                            {/* Price */}
                            <div>
                                <label htmlFor="price" className="block text-sm font-medium text-gray-700 mb-1">
                                    Price
                                </label>
                                <input
                                    type="number"
                                    id="price"
                                    {...register("price", {
                                        required: "Price required",
                                        validate:(value)=>{
                                            return value.trim()!=="" || "Please enter something"
                                        }
                                    })}
                                    placeholder="Price"
                                    className="w-full px-3 py-2 border text-black border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-black"
                                />
                                <div className=" flex justify-center">
                                    {errors?.price && (
                                        <h4 className="text-red-600 font-semibold text-sm">{errors.price.message}.</h4>
                                    )}
                                </div>
                            </div>

                            {/* Description */}
                            <div>
                                <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
                                    Description
                                </label>
                                <textarea
                                    id="description"
                                    {...register("description", {
                                        required: "Description is required",
                                        validate:(value)=>{
                                          value.trim()!=="" || "Please enter something"
                                        }
                                    })}
                                    placeholder="Description"
                                    rows="6"
                                    className="w-full px-3 py-2 border text-black border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-black"
                                ></textarea>
                                <div className=" flex justify-center">
                                    {errors?.description && (
                                        <h4 className="text-red-600 font-semibold text-sm">
                                            {errors.description.message}.
                                        </h4>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Form Footer: Button */}
                    <div className="flex justify-end">
                        <button
                            type="submit"
                            className="px-6 py-2 bg-black text-white font-semibold rounded-md shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                        >
                            Publish Product
                        </button>
                    </div>
                </form>
            </div>
            {imageloading && <Processing />}
        </div>
    );
};

export default EditProduct;

import { clearCart, setCart } from "@/redux/cartSlice";
import { Toggle } from "@radix-ui/react-toggle";
import { db } from "../../firebase.config";
import { deleteDoc, doc, getDoc, setDoc } from "firebase/firestore";
import { HeartIcon, Trash } from "lucide-react";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { SkeletonCard } from "./utils/Shimmer";
import Swal from "sweetalert2";
import { setProducts } from "@/redux/productSlice";
const Cart = () => {
    const [loading, setLoading] = useState(false);
    const dispatch = useDispatch();
    const products = useSelector((store) => store.product.products);
    const cartItems = useSelector((store) => store.cart.cartProducts);
    const userId = useSelector((store) => store.user.currentUser.userId);
    // console.log(userId);
    // console.log(cartItems);
    const userCart = doc(db, "CartProducts", userId);
    const totalPrice = cartItems.reduce((acc, val) => acc + Number(val.price), 0);
    const fetchProducts = async () => {
        setLoading(true);
        try {
            const cartItems = await getDoc(doc(db, "CartProducts", userId));
            if (cartItems.exists()) {
                let cartData = cartItems.data();
                dispatch(setCart(cartData.cartItems));
            }
        } catch (err) {
            console.log(err);
        } finally {
            setLoading(false);
        }
    };
    useEffect(() => {
        fetchProducts();
    }, []);
    const onCheckout =() => {
        Swal.fire({
            title: "Are you sure?",
            text: `Total amount to be paid : ₹${totalPrice}`,
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, Place Order!", 
        }).then(async(result) => {
            if (result.isConfirmed) {
                const cartDataId = cartItems.map((item) => item.id);
                const uptProduct = products.map((elem) => {
                    if (cartDataId.includes(elem.id)) {
                        return { ...elem, isSold: true };
                    }
                    return elem;
                });
                dispatch(setProducts(uptProduct))
                uptProduct.forEach((elem) => {
                    setDoc(doc(db, "Products", elem.id), {
                        ...elem,
                    });
                });
                await deleteDoc(doc(db, "CartProducts", userId));
                dispatch(clearCart())
                Swal.fire({
                    title: "Order Successfully Placed!",
                    text: "Thank you for choosing us.",
                    icon: "success",
                });
            }
        });
    };
    const onRemove = async (product) => {
        try {
            const cartItems = await getDoc(userCart);
            if (cartItems.exists()) {
                let cartData = cartItems.data().cartItems;
                let updatedCart = cartData.filter((cartItem) => cartItem.id !== product.id);
                console.log(updatedCart);
                await setDoc(userCart, { cartItems: updatedCart });
                dispatch(setCart(updatedCart));
            } else {
                console.log("No cart found");
            }
        } catch (error) {
            console.log(error);
        }
    };
    if (loading) return <SkeletonCard />;
    if(cartItems.length===0) return (
    <div className="w-screem flex justify-center mt-10">
        <h3>Your cart is empty</h3>
    </div>
    )
    return (
        <>
            <div className="min-h-screen bg-black p-8">
                <div className="max-w-7xl mx-auto">
                    <h1 className="text-2xl font-semibold text-white mb-8">Cart items.</h1>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {cartItems.map((product, index) => (
                            <div
                                key={index}
                                className="bg-slate-50 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 group"
                            >
                                {/* Image Container */}
                                <div className="relative overflow-hidden h-64 bg-gray-700">
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                                    />
                                    {/* Favorite Button */}
                                    <div className="absolute top-4 right-4 bg-gray-900 bg-opacity-70 px-2 pt-2 rounded-full hover:bg-opacity-100 transition-all">
                                        <Toggle
                                            aria-label="Toggle bookmark"
                                            size="sm"
                                            className="data-[state=on]:bg-transparent data-[state=on]:*:[svg]:fill-red-500 data-[state=on]:*:[svg]:stroke-red-500"
                                        >
                                            <HeartIcon />
                                        </Toggle>
                                    </div>
                                </div>

                                {/* Card Content */}
                                <div className="p-6">
                                    <h3 className="text-xl font-semibold text-black mb-2 truncate">
                                        {product.productName}
                                    </h3>

                                    <div className="flex flex-col gap-5">
                                        <div>
                                            <p className="text-sm font-semibold text-black">Price : {product.price}$</p>
                                            <p className="text-sm font-semibold text-black mt-2">
                                                Category : {product.category}
                                            </p>
                                        </div>

                                        <button
                                            className="bg-slate-800 hover:bg-black text-white p-1 flex justify-center items-center rounded-lg transition-colors"
                                            onClick={() => onRemove(product)}
                                        >
                                            Remove from cart
                                            <Trash size={20} className="ms-2 text-red-500" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
                <h1 className="text-2xl font-semibold text-white mt-8">Total Amount: {totalPrice}</h1>
                <button className="p-2 bg-white text-black rounded-sm mt-4 font-semibold" onClick={onCheckout}>
                    Procced to Checkout
                </button>
            </div>
        </>
    );
};

export default Cart;

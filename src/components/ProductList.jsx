import { setProducts } from "@/redux/productSlice.js";
import { db } from "../../firebase.config.js";
import { collection, doc, getDoc, getDocs, setDoc, } from "firebase/firestore";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { ShoppingCart, Heart, HeartIcon, Loader, AccessibilityIcon, CircleX } from "lucide-react";
import { Toggle } from "./ui/toggle.jsx";
import { Spinner } from "./ui/spinner.jsx";
import { addToCart, setCart } from "@/redux/cartSlice.js";
import { SkeletonCard } from "./utils/Shimmer.jsx";
import { toast } from "react-toastify";
const ProductList = () => {
    const [loading, setloading] = useState(false);
    const dispatch = useDispatch();
    let productDetials = useSelector((store) => store.product.products);
    const currentUser = useSelector((store)=> store.user.currentUser)
    productDetials = productDetials.filter(product=>product.user.userId !== currentUser?.userId)

    const numOfItem = useSelector((store)=> store.cart.numOfItem)

    const fetchProducts = async () => {
        try {
            setloading(true);
            const productsSnapshot = await getDocs(collection(db, "Products"));
            const data = productsSnapshot.docs.map((doc) => ({ ...doc.data() ,id:doc.id }));
            dispatch(setProducts(data));
        } catch (err) {
            console.log(err);
        } finally {
            setloading(false);
        }
    };
    const fetchCart = async () => {
        try {   
            const cartItems = await getDoc(doc(db, "CartProducts",currentUser?.userId));
            if(cartItems.exists()){
                let cartData = cartItems.data()
                dispatch(setCart(cartData.cartItems))
            }
        } catch (err) {
            console.log(err);
        }
    };
    
    useEffect(() => {
        fetchProducts();
        fetchCart();
    },[currentUser,numOfItem]);

    const onCart = async (cartProduct) => {
        if(!currentUser?.userId) return toast.error("Please login and try again.    ")
        setloading(true)
        const userCart = doc(db,"CartProducts",currentUser?.userId); 
        try {
            let checkProducts = await getDoc(doc(db,"Products",cartProduct.id))
            if(!checkProducts.data()){
                return toast.error("Product doesn't exist !")
            }

            const cart = await getDoc(userCart)
            if(cart.exists()){
                const cartData = cart.data()
                console.log(cartData.cartItems)
                const cartItemExist=cartData.cartItems.filter(item=> item.id === cartProduct.id);
                if(cartItemExist.length)
                    return toast.info("Already exist in your cart")
                let updatedCart = [...cartData.cartItems, cartProduct];
                await setDoc(userCart,{cartItems:updatedCart})
            }
            else{
                await setDoc(userCart,{cartItems:[cartProduct]})
            }
            dispatch(addToCart(cartProduct))
            toast.success("Added to cart")
        } catch (err) {
            console.log(err);
            toast.error(err)
        } finally{
            setloading(false)
        }
    };
    if (loading) return <SkeletonCard/>;
    return (
        <>
            <div className="min-h-screen bg-black p-8">
                <div className="max-w-7xl mx-auto">
                    <h1 className="text-2xl font-semibold text-white mb-8">Fresh Recommendations.</h1>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {productDetials?.map((product) => (
                            <div
                                key={product.id}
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
                                    <div className="absolute top-4 right-4 bg-gray-900 bg-opacity-70 p-2 rounded-full hover:bg-opacity-100 transition-all">
                                        <Toggle
                                            aria-label="Toggle bookmark"
                                            size="sm"
                                            className="data-[state=on]:bg-transparent data-[state=on]:*:[svg]:fill-red-500 data-[state=on]:*:[svg]:stroke-red-500 hover:bg-transparent"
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
                                            <p className="text-sm font-semibold text-black mt-2">
                                                Seller: {product.user.username}
                                            </p>
                                        </div>

                                        <button
                                            disabled={product.isSold}
                                            onClick={() => onCart(product)}
                                            className="bg-slate-800 text-white p-1 rounded-lg transition-colors flex justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                                        >
                                            <Toggle
                                                asChild
                                                aria-label="Toggle bookmark"
                                                size="sm"
                                                className="data-[state=on]:bg-transparent data-[state=on]:*:[svg]:fill-white hover:bg-transparent"
                                            >
                                                <span className="flex items-center gap-2">
                                                    {product.isSold?"Sold out":"Add to cart"}
                                                    {loading||product.isSold ? <CircleX/> :<ShoppingCart size={30} />}
                                                    
                                                </span>
                                            </Toggle>
                                        </button>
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

export default ProductList;

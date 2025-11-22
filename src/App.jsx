import Header from "./components/Header";
import ProductList from "./components/ProductList";
import { BrowserRouter, Outlet, Route, Routes } from "react-router-dom";
import "./App.css";
import Login from "./components/LoginModal";
import AddProduct from "./components/SellForm";
import Cart from "./components/Cart";
import { useEffect } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth, db } from "../firebase.config";
import { loginSuccess } from "./redux/UserSlice";
import { useDispatch, useSelector } from "react-redux";
import { ToastContainer } from "react-toastify";
import { EmptyAvatar } from "./components/utils/UserNot";
import { collection, doc, getDoc, getDocs } from "firebase/firestore";
import { setProducts } from "./redux/productSlice";
import { setCart } from "./redux/cartSlice";
import MyProducts from "./components/MyProducts";
import EditProduct from "./components/EditProduct";
function App() {
    const dispatch = useDispatch();
    const currentUser = useSelector(store=> store.user)
    const fetchProducts = async () => {
        try {
            const productsSnapshot = await getDocs(collection(db, "Products"));
            const data = productsSnapshot.docs.map((doc) => ({ ...doc.data(), id: doc.id }));
            dispatch(setProducts(data));
        } catch (err) {
            console.log(err);
        }
    };
    const fetchCart = async () => {
        try {
            const cartItems = await getDoc(doc(db, "CartProducts", currentUser?.userId));
            if (cartItems.exists()) {
                let cartData = cartItems.data();
                dispatch(setCart(cartData.cartItems));
            }
        } catch (err) {
            console.log(err);
        }
    };

    useEffect(() => {
        
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            if (user) {
                const userData = {
                    userId: user.uid,
                    username: user.displayName,
                    email: user.email,
                    photoURL: user.photoURL,
                };
                dispatch(loginSuccess(userData));
            }
            fetchProducts()
            fetchCart()
        });
        return () => {
            unsubscribe();
        };
    }, []);

    const isLogin = useSelector((store) => store.user.isLogin);
    return (
        <>
            <BrowserRouter>
                <ToastContainer />
                <Header />
                <Routes>
                    <Route path="/" element={<ProductList />} />
                    <Route path="/sell" element={isLogin ? <AddProduct /> : <EmptyAvatar />} />
                    <Route path="/cart" element={isLogin ? <Cart /> : <EmptyAvatar />} />
                    <Route path="/myproducts" element={isLogin ? <MyProducts /> : <EmptyAvatar />} />
                    <Route path="/edit-product/:id" element={isLogin ? <EditProduct/> : <EmptyAvatar />} />
                </Routes>
            </BrowserRouter>
        </>
    );
}

export default App;

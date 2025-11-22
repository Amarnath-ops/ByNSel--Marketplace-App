import React, {  useState } from "react";
import { Link } from "react-router-dom";
import Login from "./LoginModal";
import Profile from "./ProfileModal";
import { useSelector } from "react-redux";
const Header = () => {
    const [LoginModal, setLoginModal] = useState(false);
    const [ProfileModal, setProfileModal] = useState(false);
    const currentUser = useSelector((store) => store.user.currentUser);
    const isLogin = useSelector(store=>store.user.isLogin)
    const numOfItem = useSelector((store) => store.cart.numOfItem);
    // console.log(currentUser,cartDetials)
    return (
        <>
            <header>
                <div className="flex bg-black h-20 justify-between items-center border-b w-[90vw] ms-20">
                    <div className="flex right-side-header">
                        <Link
                            to="/cart"
                            className="flex ms-5 gap-2 items-center justify-center  p-2 text-sm rounded-[10px]"
                        >
                            <img src="src\assets\shopping-bag (9).svg" alt="" className="w-5" />
                            <p>{isLogin?numOfItem:""}</p>
                        </Link>
                        <Link to="/myproducts" className="flex ms-5 gap-2 items-center  p-2 rounded-[10px]">
                            <img src="src\assets\box.svg" alt="" className="w-5 h-5" />
                            <p>My Products</p>
                        </Link>
                    </div>
                    <Link to="/" className=" text-3xl ms-15 logo ">
                        By'N'Sel
                    </Link>
                    <div className="flex">
                        <Link to="/sell" className="flex me-5 gap-2 items-center  p-2 text-sm rounded-[10px]">
                            <img src="src\assets\tag.svg" alt="" className="w-5 h-5" />
                            <p>Sell</p>
                        </Link>
                        {!currentUser ? (
                            <button
                                onClick={() => setLoginModal(true)}
                                className="flex me-5 gap-2 items-center bg-black p-2 text-sm rounded-[10px]"
                            >
                                Login
                            </button>
                        ) : (
                            <button
                                className="w-15 h-15 me-10 flex items-center"
                                onClick={() => setProfileModal((prevState) => !prevState)}
                            >
                                <img
                                    src={currentUser?.photoURL}
                                    alt=""
                                    className="w-full border-3 border-white-500 rounded-full"
                                />
                            </button>
                        )}
                    </div>
                </div>
                {LoginModal && <Login setLoginModal={setLoginModal} />}
                {ProfileModal && <Profile setProfileModal={setProfileModal} />}
            </header>
        </>
    );
};

export default Header;

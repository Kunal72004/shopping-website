import React from "react";
import { FaCartShopping } from "react-icons/fa6";
import { NavLink } from "react-router-dom";
import Home from "../pages/Home";
import Cart from "../pages/Cart";
import { useSelector } from "react-redux";

const Navbar = () => {
  const {cart} = useSelector((state)=>state);
  return (
    <div className="bg-slate-900">
      <div className=" flex max-w-5xl h-20 items-center justify-between mx-auto">
        <NavLink to={"/"}>
          <img
            className="h-15"
            src="https://png.pngtree.com/png-clipart/20230130/original/pngtree-shopping-logo-png-image_8934851.png"
            alt=""
          />
        </NavLink>
        <div className="flex gap-4 items-center font-medium text-slate-100">
          <NavLink to={"/"}>
            <p>Home</p>
          </NavLink>
          <NavLink to={"/cart"}>
          <div className="relative">
            <FaCartShopping className="text-3xl" />
            {cart.length>0 && <span className="absolute -top-1 -right-2 animate-bounce bg-green-600 w-5 h-5 rounded-full texxt-white flex justify-center items-center">{cart.length}</span>}
          </div>
          </NavLink>
        </div>
      </div>
    </div>
  );
};

export default Navbar;

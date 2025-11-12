import React from "react";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { add, remove } from "../redux/slices/CartSlice";
import { toast } from "react-hot-toast";
import './Product.css'

const Product = ({ post }) => {
  const { cart } = useSelector((state) => state);
  console.log();

  const dispatch = useDispatch();

  const removeFromCart = () => {
    dispatch(remove(post.id));
    toast.error("Item removed from cart");
  };

  const addToCart = () => {
    dispatch(add(post));
    toast.success("Add item succesfully");
  };

  return (
    <div className="product flex flex-col shadow-2xl hover:shadow-[0px_4px_16px_rgba(17,17,26,0.1),_0px_8px_24px_rgba(17,17,26,0.1),_0px_16px_56px_rgba(17,17,26,0.1)] items-center justify-between hover:scale-110 transition duration-300 ease-in gap-3 p-4 mt-10 ml-5 rounded-xl">
      <div>
        <p className="text-gray-700 truncate font-semibold text-lg text-left w-40 mt-1 ">
          {post.title}
        </p>
      </div>
      <div>
        <p className="w-40 text-gray-400 font-normal text-[10px] text-left">
          {post.description.split(" ").slice(0, 10).join(" ") + "..."}
        </p>
      </div>
      <div className="h-[180px] ">
        <img className="w-full h-full" src={post.image} alt="" />
      </div>
      <div className="flex justify-center gap-10 items-center w-full mt-5">
        <div >
          <p className="text-green-600 font-semibold">${post.price}</p>
        </div>
        <div>
          {cart.some((p) => p.id === post.id) ? (
            <button className="remove text-gray-700 border-2 border-gray-700 rounded-full font-semibold text-[10px] p-1 px-1 uppercase hover:bg-gray-700 hover:text-white transition duration-300 ease-in" onClick={removeFromCart}>Remove Item</button>
          ) : (
            <button className="add text-gray-700 border-2 border-gray-700 rounded-full font-semibold text-[10px] p-1 px-1 uppercase hover:bg-gray-700 hover:text-white transition duration-300 ease-in" onClick={addToCart}>Add To Cart</button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Product;

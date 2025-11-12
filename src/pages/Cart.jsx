import React, { useState } from "react";
import { useSelector } from "react-redux";
import { NavLink } from "react-router-dom";
import CartItem from "../components/CartItem";
import { useEffect } from "react";
import './Cart.css'

const Cart = () => {
  const [totalAmount, setTotalAmount] = useState(0)
  const { cart } = useSelector((state) => state);
  // console.log(cart);


  useEffect(() => {
   setTotalAmount(cart.reduce((acc,curr)=> acc + curr.price ,0));
  //  console.log(totalAmount);
   
  }, [cart])
  

  return (
    <div className=" ">
      {cart.length > 0 ? (
        <div className="flex w-5xl mx-auto ">
          <div className="w-[40rem]">
            {cart.map((item, idx) => (
              <CartItem key={item.id} item={item} itemIndex={idx} />
            ))}
          </div>
          <div className="flex flex-col justify-between max-h-[80vh]  p-5 mt-1">
            <div className="mt-6">
              <h1 className="text-green-800 text-xl font-semibold">Your Cart</h1>
              <h1 className="text-green-600 text-4xl font-bold uppercase">Summary</h1>
              <p className=" mt-2">
                <span className="font-bold text-gray-700 ">Total items : {cart.length}</span>
              </p>
            </div>
            <div className=" ">
              <p className="text-gray-900 font-semibold ">Total Amount : <span className="font-bold  ">${totalAmount}</span> </p>
              <button className="cartbtn w-full bg-green-800 font-bold  text-white py-2 px-5 rounded-md mt-3 " >CheckOut Now</button>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex flex-col justify-center items-center mt-[250px] ">
          <h1 className="text-4xl">Page is Empty!</h1>
          <NavLink to={"/"}>
            <button className="cartbtn w-full bg-green-700  text-white py-2 px-5 rounded-md mt-7 ">Shop Now</button>
          </NavLink>
        </div>
      )}
    </div>
  );
};

export default Cart;

import React from "react";
import { MdDelete } from "react-icons/md";
import { useDispatch } from "react-redux";
import { remove } from "../redux/slices/CartSlice";
import { toast } from "react-hot-toast";

const CartItem = ({ item, itemIndex }) => {
  const dispatch = useDispatch();
  const removeFromCart = ()=>{
    dispatch(remove(item.id));
    toast.error("item deleted succesfully");
  }
  return (
    <div className="p-5">
      <div className="flex max-h-[300px] border-b-2 p-4 gap-5 pb-6 mt-2">
        <div  >
          <img className="max-w-[120px] h-auto"  src={item.image} alt=""  />
        </div>
        <div className="flex flex-col gap-5">
          <h1 className="font-bold text-gray-700 text-lg  ">{item.title}</h1>
          <h1 className="text-gray-500">{item.description.split(" ").slice(0,14).join(" ")+"..."}</h1>
          <div className="flex items-center justify-between">
            <p className="text-green-600">${item.price}</p>
            <div onClick={removeFromCart} className="bg-red-200 w-[25px] h-[25px] flex justify-center items-center rounded-full ">
              <MdDelete className="text-red-900 "  />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartItem;

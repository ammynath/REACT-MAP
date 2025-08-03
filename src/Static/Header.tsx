import React from "react";
import shopping from "../assets/shopping-cart-2790225_640.png"

import { FaShoppingCart } from "react-icons/fa";

import { IoMdHelpCircleOutline } from "react-icons/io";

import { FaRegUser } from "react-icons/fa";

import { IoSearchSharp } from "react-icons/io5";
// import { Link } from "react-router-dom";

const Header: React.FC = () => {
  return (
    <>
      <div className="w-100% h-20 justify-center bg-white flex items-center relative">
        <div className="p-10">
          <img src={shopping} className="w-40 h-20" />
        </div>
        <div className="flex items-center gap-9">
          <div className="flex p-5 h-4 w-120 items-center justify-center   border-gray-600 border-1">
            <IoSearchSharp className="text-3xl text-gray-600" />
            <input
              className="p-5 h-4 w-120 text-gray-900 outline-none"
              placeholder="Search products,brands and categories."
            />
          </div>

          <button className="p-4 bg-amber-500 shadow-xl rounded-md h-10 flex items-center hover:cursor-pointer hover:bg-amber-600 text-white">
            Search
          </button>

          <nav className="flex items-center justify-between list-none w-80 ">
            
            <li 
            
            className="flex items-center gap-3 text-xl hover:cursor-pointer hover:text-amber-500">
              <FaRegUser />
              Account
             
            </li>
            <li className="flex items-center gap-3 text-xl hover:cursor-pointer hover:text-amber-500">
              <IoMdHelpCircleOutline />
              Help
            </li>
            <li className="flex items-center gap-3 text-xl hover:cursor-pointer hover:text-amber-500">
              <FaShoppingCart /> Cart
            </li>
          </nav>
        </div>
      </div>
    </>
  );
};

export default Header;
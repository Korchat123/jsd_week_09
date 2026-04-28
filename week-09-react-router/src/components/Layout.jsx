import { Outlet } from "react-router-dom";
import { useContext } from "react";
import Navbar from "./Navbar";
import Cart from "./Cart";
import { CartContext } from "../context/cartContex/CartContext";

export default function Layout() {
  const {setCart,cartHandler,cartArray}=useContext(CartContext);
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      <div className="bg-green-500">
      
        <Navbar />
      </div>
      <Cart cartArray={cartArray}/>
      <div className="p-6 max-w-4xl mx-auto w-full">
      
        <Outlet />
      </div>
    </div>
  );
}

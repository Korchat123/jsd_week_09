import { useState,useEffect } from "react";
import { CartContext } from "./CartContext";
export const CartProvider=({children})=>{


 const [cartArray,setCart]=useState([]);

const cartHandler = (productAdded) => {
    setCart((prevCart) => {
      const inCart = prevCart.find((item) => item.id === productAdded.id);
      if (!inCart) {
        return [...prevCart, { ...productAdded, quantity: 1 }];
      } else {
        return prevCart.map((item) =>
          item.id === productAdded.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
    });
  };

  return (
    <CartContext.Provider value={{ cartArray, setCart, cartHandler }}>
      {children}
    </CartContext.Provider>
  );
};
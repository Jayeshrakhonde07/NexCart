import { useContext } from "react";
import { DataContext } from "./DataContext";

export const useCart = () => {
  const context = useContext(DataContext);

  if (!context) {
    throw new Error("useCart must be used inside a DataProvider.");
  }

  return {
    cartItem: context.cartItems,
    cartCount: context.cartCount,
    cartTotal: context.cartTotal,
    addToCart: context.addToCart,
    updateQuantity: context.changeQuantity,
    deleteItem: context.removeFromCart,
    clearCart: context.clearCart,
  };
};

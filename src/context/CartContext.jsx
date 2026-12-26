/* eslint-disable react-refresh/only-export-components */

import { createContext,useContext,useState ,useEffect} from "react";

const CartContext= createContext();

export function CartProvider({children}){

    const [cart, setCart] = useState(()=>{
      const savedCart = localStorage.getItem("cart");

      return savedCart? JSON.parse(savedCart): [];
    });

    useEffect(()=>{
      localStorage.setItem("cart", JSON.stringify(cart));
    },[cart])

  // Add product to cart
  const handleAddtoCart = (product) => {

    const existingProduct = cart.find((cartProduct) =>
      cartProduct.id === product.id
    );

    if (existingProduct) {

      const updatedCart = cart.map((cartProduct) => {

        if (cartProduct.id === product.id) {
          return {
            ...cartProduct,
            quantity: cartProduct.quantity + (typeof product.quantity === "number" ? product.quantity: 1)
          };
        }

        return cartProduct;
      });

      setCart(updatedCart);

    } else {
      setCart([...cart, { ...product, quantity: typeof product.quantity === "number" ? product.quantity : 1}]);
    }
  };

  // Increase quantity
  const handleIncrease = (productId) => {

    const updatedCart = cart.map((product) => {

      if (product.id === productId) {
        return {
          ...product,
          quantity: product.quantity + 1
        };
      }

      return product;
    });

    setCart(updatedCart);
  };

  // Decrease quantity
  const handleDecrease = (productId) => {

    const updatedCart = cart.map((product) => {

      if (product.id === productId) {
        return {
          ...product,
          quantity: product.quantity - 1
        };
      }

      return product;
    }).filter((product) => product.quantity > 0);

    setCart(updatedCart);
  };

  // Remove product
  const handleRemove = (productId) => {

    const updatedCart = cart.filter((product) => {
      return product.id !== productId;
    });

    setCart(updatedCart);
  };

  // Clear entire cart
const clearCart = () => {
  setCart([]);
};

  // Calculate grand total
  const totalPrice = cart.reduce((total, product) => {
    return total + product.price * product.quantity;
  }, 0);


  return (
    <CartContext.Provider 
    value={{
      cart,
      handleAddtoCart,
       handleIncrease,
        handleDecrease,
        handleRemove,
        clearCart,
        totalPrice
    }}
    >
      {children}
    </CartContext.Provider>
  )

}

export function useCart(){
  return useContext(CartContext)
}
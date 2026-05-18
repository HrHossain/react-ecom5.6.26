import { useEffect, useState } from 'react'
import { CartContext } from './CartContext';

const CartProvider = ({children}) => {
    const [cartItems,setCartItems] = useState(() =>
        {
        const savedCart = localStorage.getItem("cart");
        return savedCart ? JSON.parse(savedCart) : [];
    })

    useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cartItems));
  }, [cartItems]);


  const addToCart = (product) => {
    
    setCartItems((prevItems) => {
       
      const isExist = prevItems.find((item) => item.id === product.id);

      if (isExist) {
        return prevItems.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevItems, { ...product, quantity:product?.quantity || 1 }];
    });
  };

  const deleteCart = (id)=>{
     if (!id) return;

        setCartItems((prev)=>prev.filter(cart=> cart.id !== id))
    
  }

  const updateQuantity = (id , quantity) =>{
    if (quantity < 1) return;
    setCartItems(prev => prev.map(cart=>cart.id === id ? {...cart,quantity:quantity}:cart))
  }

  const addToCartBySinglePage = (product)=>{

    if(product.quantity === 0){
        return;
    }
   
  const isExist = cartItems.find(item => item.id === product.id);

  if (isExist) {
   
    const updatedCart = cartItems.map(item => 
      item.id === product.id ? product : item
    );
    setCartItems(updatedCart);
  } else {
   
    setCartItems([...cartItems, product]);
  }
     
  }

  const totalItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return(
    <CartContext.Provider value={{ cartItems, addToCart, totalItems,setCartItems,updateQuantity,deleteCart,addToCartBySinglePage}}>
        {
            children
        }
    </CartContext.Provider>
  )
  
}

export default CartProvider
import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Cart() {
  const { cart, removeFromCart } = useContext(CartContext);

  return (
    <div>
      <h2 style={{ textAlign: "center", marginTop: "20px" }}>Your Cart</h2>
      
      {/* Adding a quick check to show a message if the cart is empty */}
      {cart.length === 0 ? (
        <p style={{ textAlign: "center" }}>Your cart is currently empty.</p>
      ) : (
        <div className="product-grid">
          {cart.map((item, index) => (
            // Using index in the key just in case you add the same product twice!
            <div className="product-card" key={`${item.id}-${index}`}>
              <img src={item.image} alt={item.title} />
              <h4>{item.title}</h4>
              <p className="price">${item.price}</p>
              <button 
                className="btn" 
                style={{ backgroundColor: "red" }} 
                onClick={() => removeFromCart(item.id)}
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Cart;
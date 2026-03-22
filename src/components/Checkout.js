import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Checkout() {
  const { cart } = useContext(CartContext);

  // Calculate the total price of all items in the cart
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div style={{ display: "flex", justifyContent: "center", marginTop: "40px" }}>
      {/* Reusing your product-card class to make a nice checkout box */}
      <div className="product-card" style={{ width: "100%", maxWidth: "400px" }}>
        <h2>Checkout Summary</h2>
        <p>You are purchasing {cart.length} item(s).</p>
        
        <hr style={{ border: "1px solid #f4f6f8", margin: "15px 0" }} />
        
        <h3>
          Total: <span className="price">${total.toFixed(2)}</span>
        </h3>
        
        {/* Using your btn class, and adding a simple alert so the button "works" */}
        <button 
          className="btn" 
          style={{ width: "100%", marginTop: "15px", padding: "12px", fontSize: "16px" }}
          onClick={() => alert("Order placed successfully! Practical complete!")}
        >
          Place Order
        </button>
      </div>
    </div>
  );
}

export default Checkout;
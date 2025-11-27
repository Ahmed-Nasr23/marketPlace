import React from 'react';
import './Cart.css'; 

const Cart = ({ cartItems, increaseQuantity, decreaseQuantity, clearCart }) => {
  const total = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <div className="cart-container">
      <h2>Shopping Cart</h2>

      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div className="cart-list">
          {cartItems.map(item => (
            <div key={item.id} className="cart-item">
              <img src={item.image} alt={item.title} className="cart-item-image" />
              <div className="item-details">
                <h4>{item.title}</h4>
                <p>Price: ${item.price.toFixed(2)}</p>
              </div>

              <div className="quantity-controls">
                <button onClick={() => decreaseQuantity(item.id)} className="quantity-button">-</button>
                <span className="quantity-display">{item.quantity}</span> 
                <button onClick={() => increaseQuantity(item.id)} className="quantity-button">+</button>
              </div>
              
              <p className="item-subtotal">Subtotal: ${(item.price * item.quantity).toFixed(2)}</p>
            </div>
          ))}

          <div className="cart-summary">
            <h3>Total Amount: ${total.toFixed(2)}</h3>
            
            <button 
              onClick={() => {
                alert('Purchase completed! Thank you.');
                clearCart(); 
              }}
              className="purchase-button"
            >
              Complete Purchase
            </button>

            <button 
              onClick={() => {
                const isConfirmed = window.confirm('Are you sure you want to cancel the entire order?');
                if (isConfirmed) {
                  clearCart(); 
                }
              }}
              className="cancel-button"
            >
              Cancel Purchase
            </button>

          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
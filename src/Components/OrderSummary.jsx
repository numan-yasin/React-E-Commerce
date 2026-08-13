import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { updateQuantity, removeFromCart, clearCart } from "../store/cartSlice";
import "./OrderSummary.css";

const OrderSummary = () => {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderNumber, setOrderNumber] = useState("");

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shipping = subtotal > 100 || subtotal === 0 ? 0 : 9.99;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  const handleQtyChange = (id, currentQty, amount) => {
    const newQty = currentQty + amount;
    if (newQty <= 0) {
      dispatch(removeFromCart(id));
    } else {
      dispatch(updateQuantity({ id, quantity: newQty }));
    }
  };

  const handleCheckout = () => {
    if (cartItems.length === 0) return;
    
    setOrderNumber(`AURA-${Math.floor(100000 + Math.random() * 900000)}`);
    setOrderPlaced(true);
    dispatch(clearCart());
  };

  if (orderPlaced) {
    return (
      <div className="order-summary-container">
        <div className="success-card">
          <div className="success-icon-wrapper">
            <span className="success-icon">✓</span>
          </div>
          <h1>Order Confirmed!</h1>
          <p className="success-subtitle">Thank you for shopping with AURA. Your order is on its way!</p>
          <div className="receipt-box">
            <div className="receipt-row">
              <span>Order Number</span>
              <strong>{orderNumber}</strong>
            </div>
            <div className="receipt-row">
              <span>Est. Delivery</span>
              <strong>3-5 Business Days</strong>
            </div>
            <div className="receipt-divider"></div>
            <div className="receipt-row total-row">
              <span>Amount Paid</span>
              <strong>${total.toFixed(2)}</strong>
            </div>
          </div>
          <Link to="/shop" className="continue-btn">
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="order-summary-container">
        <div className="empty-cart-card">
          <span className="empty-cart-icon">🛒</span>
          <h2>Your Cart is Empty</h2>
          <p>Explore our shop and add some items to get started!</p>
          <Link to="/shop" className="go-shop-btn">
            Browse Shop
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="order-summary-container main-checkout">
      <div className="checkout-layout">
        <div className="cart-pane">
          <h2>Shopping Cart ({cartItems.length} items)</h2>
          <div className="cart-items-list">
            {cartItems.map((item) => (
              <div key={item.id} className="cart-item-row">
                <div className="cart-item-image">
                  <img src={item.image} alt={item.title} />
                </div>
                <div className="cart-item-details">
                  <h3>{item.title}</h3>
                  <p className="cart-item-category">{item.category}</p>
                  
                  {item.isDiscounted && (
                    <span className="cart-sale-tag">Discount Applied</span>
                  )}
                  
                  <button
                    onClick={() => dispatch(removeFromCart(item.id))}
                    className="remove-item-btn"
                  >
                    Remove
                  </button>
                </div>
                
                <div className="cart-item-quantity-price">
                  <span className="item-row-price">${(item.price * item.quantity).toFixed(2)}</span>
                  <div className="quantity-controller">
                    <button onClick={() => handleQtyChange(item.id, item.quantity, -1)}>-</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => handleQtyChange(item.id, item.quantity, 1)}>+</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="summary-sidebar">
          <h2>Order Summary</h2>
          
          <div className="summary-rows">
            <div className="summary-row">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Shipping</span>
              <span>{shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}</span>
            </div>
            <div className="summary-row">
              <span>Sales Tax (8%)</span>
              <span>${tax.toFixed(2)}</span>
            </div>
            {shipping > 0 && (
              <p className="shipping-promo">
                Add <strong>${(100 - subtotal).toFixed(2)}</strong> more to get <strong>FREE SHIPPING</strong>!
              </p>
            )}
            
            <div className="summary-divider"></div>
            
            <div className="summary-row total">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>
          
          <button onClick={handleCheckout} className="checkout-btn">
            Place Order
          </button>
          
          <div className="summary-badges">
            <span>🔒 Secure Checkout</span>
            <span>⚡ Fast Shipping</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderSummary;

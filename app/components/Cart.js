'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Cart({ cart, tableId, restaurant, onUpdateCart, onClose, onOrderPlaced }) {
  const [loading, setLoading] = useState(false);
  const [phone, setPhone] = useState('');
  const router = useRouter();

  const totalPrice = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  
  const handlePlaceOrder = async () => {
    setLoading(true);
    try {
      // NOTE: This will require an API route, which we will create later.
      // For now, we'll simulate a success.
      console.log('Placing order:', { cart, tableId, restaurantId: restaurant.id, phone });
      
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1500));

      alert('Order placed successfully! (Simulation)');
      onOrderPlaced(); // This will clear the cart
      // router.push(`/order/${data.orderId}`); // We will implement this later

    } catch (error) {
      console.error(error);
      alert('Error placing order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="cart-modal-overlay" onClick={onClose}>
      <div className="cart-modal" onClick={(e) => e.stopPropagation()}>
        <div className="cart-modal-header">
          <h2>Your Order at {restaurant.name}</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>
        <div className="cart-modal-body">
           {cart.length === 0 ? (
            <p>Your cart is empty.</p>
          ) : (
            cart.map(item => (
              <div key={item.id} className="cart-list-item">
                <span className="item-name">{item.name}</span>
                <div className="item-details">
                  <div className="new-quantity-adjuster">
                    <button onClick={() => onUpdateCart(item, 'remove')}>-</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => onUpdateCart(item, 'add')}>+</button>
                  </div>
                  <span className="item-price">₹{item.price * item.quantity}</span>
                </div>
              </div>
            ))
          )}
        </div>
        <div className="cart-modal-footer">
          <div className="summary-row total">
            <strong>Total</strong>
            <strong>₹{totalPrice.toFixed(2)}</strong>
          </div>
          <div className="phone-input-group">
            <label htmlFor="phone">Phone Number (Optional)</label>
            <input 
              type="tel" 
              id="phone" 
              name="phone"
              placeholder="For feedback & offers"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>
          <button 
            className="place-order-btn-modal" 
            onClick={handlePlaceOrder}
            disabled={loading || cart.length === 0}
          >
            {loading ? 'Placing...' : 'Place My Order'}
          </button>
        </div>
      </div>
    </div>
  );
}
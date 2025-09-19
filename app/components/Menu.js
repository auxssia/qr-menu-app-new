'use client';

import { useState } from 'react';
import Cart from './Cart';

export default function Menu({ menuItems, tableId, restaurant }) {
  const [cart, setCart] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [isCartOpen, setIsCartOpen] = useState(false);

  const categories = ['All', ...new Set(menuItems.map(item => item.category).filter(Boolean))];
  const filteredMenuItems = selectedCategory === 'All' ? menuItems : menuItems.filter(item => item.category === selectedCategory);

  const handleUpdateCart = (item, action) => {
    setCart(currentCart => {
      const itemIndex = currentCart.findIndex(cartItem => cartItem.id === item.id);
      if (itemIndex > -1) {
        const newCart = [...currentCart];
        if (action === 'add') {
          newCart[itemIndex].quantity += 1;
        } else if (action === 'remove') {
          newCart[itemIndex].quantity -= 1;
          if (newCart[itemIndex].quantity <= 0) {
            newCart.splice(itemIndex, 1);
          }
        }
        return newCart;
      } else if (action === 'add') {
        return [...currentCart, { ...item, quantity: 1 }];
      }
      return currentCart;
    });
  };

  const handleOrderSuccess = () => {
    setCart([]);
    setIsCartOpen(false);
  };

  const totalItems = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <div className="app-container menu-page">
      {isCartOpen && (
        <Cart
          cart={cart}
          tableId={tableId}
          restaurant={restaurant}
          onUpdateCart={handleUpdateCart}
          onClose={() => setIsCartOpen(false)}
          onOrderPlaced={handleOrderSuccess}
        />
      )}
      
      <header className="menu-header">
        <h1>{restaurant.name}</h1>
        <p>Welcome to Table {tableId}</p>
      </header>
      
      <div className="category-filters">
        {categories.map(category => (
          <button
            key={category}
            className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>
      
      <div className="menu-items-grid">
        {filteredMenuItems.map(item => (
          <div key={item.id} className="menu-item-card">
            <div className="menu-item-info">
              <h3>{item.name}</h3>
              <p>{item.description}</p>
              <span className="price">₹{item.price}</span>
            </div>
            <div className="menu-item-actions">
              {cart.find(cartItem => cartItem.id === item.id) ? (
                <div className="quantity-adjuster">
                  <button onClick={() => handleUpdateCart(item, 'remove')}>-</button>
                  <span>{cart.find(cartItem => cartItem.id === item.id).quantity}</span>
                  <button onClick={() => handleUpdateCart(item, 'add')}>+</button>
                </div>
              ) : (
                <button className="add-to-cart-btn" onClick={() => handleUpdateCart(item, 'add')}>Add</button>
              )}
            </div>
          </div>
        ))}
      </div>

      {totalItems > 0 && (
        <div className="cart-footer">
          <button className="view-cart-btn" onClick={() => setIsCartOpen(true)}>
            <span>View Your Order</span>
            <span className="cart-item-count">{totalItems}</span>
          </button>
        </div>
      )}
    </div>
  );
}
// ShoppingCart.js
import React, { useState, useEffect, useMemo } from 'react';

const ShoppingCart = () => {
  const [items, setItems] = useState([]);
  const [products] = useState([
    { id: 1, name: 'iPhone', price: 999 },
    { id: 2, name: 'MacBook', price: 1999 },
    { id: 3, name: 'iPad', price: 599 }
  ]);

  // 從 localStorage 載入購物車
  useEffect(() => {
    const savedCart = localStorage.getItem('shopping-cart');
    if (savedCart) {
      try {
        setItems(JSON.parse(savedCart));
      } catch (error) {
        console.error('Failed to load cart from localStorage:', error);
      }
    }
  }, []);

  // 儲存購物車到 localStorage
  useEffect(() => {
    if (items.length > 0) {
      localStorage.setItem('shopping-cart', JSON.stringify(items));
    }
  }, [items]);

  // 計算總價
  const totalPrice = useMemo(() => {
    return items.reduce((total, item) => total + item.price * item.quantity, 0);
  }, [items]);

  // 計算總商品數量
  const totalItems = useMemo(() => {
    return items.reduce((total, item) => total + item.quantity, 0);
  }, [items]);

  const addToCart = (product) => {
    setItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === product.id);
      
      if (existingItem) {
        return prevItems.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prevItems, { ...product, quantity: 1 }];
      }
    });
  };

  const removeFromCart = (productId) => {
    setItems(prevItems => prevItems.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(productId);
      return;
    }

    setItems(prevItems =>
      prevItems.map(item =>
        item.id === productId
          ? { ...item, quantity: newQuantity }
          : item
      )
    );
  };

  const clearCart = () => {
    setItems([]);
    localStorage.removeItem('shopping-cart');
  };

  return (
    <div className="shopping-cart">
      <h2>Shopping Cart</h2>
      
      {/* 產品列表 */}
      <div className="products">
        <h3>Available Products</h3>
        {products.map(product => (
          <div key={product.id} className="product" data-testid="product">
            <span>{product.name} - ${product.price}</span>
            <button
              onClick={() => addToCart(product)}
              data-testid={`add-${product.id}`}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>

      {/* 購物車內容 */}
      <div className="cart-content">
        <h3>Cart Items ({totalItems})</h3>
        {items.length === 0 ? (
          <p data-testid="empty-cart">Your cart is empty</p>
        ) : (
          <>
            {items.map(item => (
              <div key={item.id} className="cart-item" data-testid="cart-item">
                <span>{item.name}</span>
                <div className="quantity-controls">
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    data-testid={`decrease-${item.id}`}
                  >
                    -
                  </button>
                  <span data-testid={`quantity-${item.id}`}>{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    data-testid={`increase-${item.id}`}
                  >
                    +
                  </button>
                </div>
                <span>${item.price * item.quantity}</span>
                <button
                  onClick={() => removeFromCart(item.id)}
                  data-testid={`remove-${item.id}`}
                >
                  Remove
                </button>
              </div>
            ))}
            
            <div className="cart-total">
              <h3 data-testid="total-price">Total: ${totalPrice}</h3>
              <button
                onClick={clearCart}
                data-testid="clear-cart"
                className="clear-button"
              >
                Clear Cart
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default ShoppingCart;
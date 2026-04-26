import React, { useState, useEffect } from 'react';
import { products } from './products';
import { ProductList } from './components/ProductList';
import { ShoppingCart } from './components/ShoppingCart';
function App() {
  const [cartItems, setCartItems] = useState([]);
  const [totalPrice, setTotalPrice] = useState(0);
  const handleAddToCart = (productToAdd) => {
    const existingItem = cartItems.find(item => item.id === productToAdd.id);
    if (existingItem) {
      setCartItems(prevItems =>
        prevItems.map(item =>
          item.id === productToAdd.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCartItems(prevItems => [...prevItems, { ...productToAdd, quantity: 1 }]);
    }
  };
  const handleRemoveItem = (itemId) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== itemId));
  };
  useEffect(() => {
    const total = cartItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
    setTotalPrice(total);
  }, [cartItems]);
  return (
    <div style={{ display: 'flex', gap: '20px' }}>
      <div style={{ flex: 1 }}>
        <h1>Наши товары</h1>
        <ProductList products={products} onAddToCart={handleAddToCart} />
      </div>
      <div style={{ flex: 1 }}>
        <ShoppingCart
          items={cartItems}
          onRemoveItem={handleRemoveItem}
          totalPrice={totalPrice}
        />
      </div>
    </div>
  );
}
export default App;
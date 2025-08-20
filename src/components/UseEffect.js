import React, { useEffect, useState } from 'react';

function UseEffect() {
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    document.title = `Cart (${cartItems.length} items)`;
  }, [cartItems]);

  const addItem = () => {
    setCartItems([...cartItems, `Item ${cartItems.length + 1}`]);
  };

  return (
    <div>
      <h2>Shopping Cart</h2>
      <button onClick={addItem}>Add Item</button>
      <ul>
        {cartItems.map((item, index) => <li key={index}>{item}</li>)}
      </ul>
    </div>
  );
}

export default UseEffect;

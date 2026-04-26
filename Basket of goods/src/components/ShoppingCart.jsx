export const ShoppingCart = ({ items, onRemoveItem, totalPrice }) => {
  return (
    <div className="shopping-cart">
      <h2>Корзина</h2>
      {items.length === 0 ? (
        <p>Корзина пуста</p>
      ) : (
        <>
          <ul>
            {items.map(item => (
              <li key={item.id}>
                <strong>{item.name}</strong> — {item.quantity} шт. — {item.price * item.quantity} руб.
                <button onClick={() => onRemoveItem(item.id)} style={{ marginLeft: '10px' }}>Удалить</button>
              </li>
            ))}
          </ul>
          <h3>Общая сумма: {totalPrice} руб.</h3>
        </>
      )}
    </div>
  );
};
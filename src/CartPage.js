import { FaShoppingCart } from 'react-icons/fa';
import './index.css';

const CartPage = ({ cartItems, removeFromCart }) => {
  // Ensure cartItems is an array, default to empty if undefined
  const items = Array.isArray(cartItems) ? cartItems : [];

  // Calculate total price and items
  const totalPrice = items.reduce((acc, item) => acc + (item.price * (item.quantity || 1)), 0);
  const totalItems = items.reduce((acc, item) => acc + (item.quantity || 0), 0);

  return (
    <div className="page">
      
      <div className="cart-header">
        <h2>
          <div>Cart</div>
          <div className="icon">
            <FaShoppingCart />
            <span className="count">{totalItems}</span>
          </div>
        </h2>
      </div>
      {items.length === 0 ? (
        <p className="cartpage">Cart is empty</p>
      ) : (
        <div className="items">
          {items.map((item) => (
            <div className="item" key={item.id || item.name}> {/* Use id or name as key */}
              <h3>{item.name}</h3><hr></hr>
              <img src={item.image} alt={item.name} className="image" />
              <div className="item-details">
                <p>NGN {item.price.toLocaleString()}<hr></hr>
                {item.quantity || 1} {item.quantity === 1} units</p><hr></hr>
                <button onClick={() => removeFromCart(item)} className="remove">Remove</button>
              </div>
            </div>
          ))}
        </div>
      )}
      <div className="total-price">
        <h3>Total Price: NGN {totalPrice.toLocaleString()}</h3>
      </div>
    </div>
  );
};

export default CartPage;
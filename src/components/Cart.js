import { useSelector, useDispatch } from 'react-redux';
import { clearCart } from '../store/cartSlice';
import CartItem from './CartItem';

function Cart() {
  const dispatch = useDispatch();

  // TODO 8: Use useSelector to get items from the cart state
  const items = useSelector((state) => state.cart.items);

  // TODO 9: Use useSelector to get totalQuantity from the cart state
  const totalQuantity = useSelector((state) => state.cart.totalQuantity);

  // TODO 10: Dispatch clearCart action
  const handleClearCart = () => {
    dispatch(clearCart());
  };

  // TODO 11: Calculate total price (price * quantity for each item)
  const totalPrice = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    // TODO 12: Build the cart UI
    <div className="card">
      <div className="card-header d-flex justify-content-between align-items-center">
        <h5 className="mb-0">Cart ({totalQuantity} item{totalQuantity !== 1 ? 's' : ''})</h5>
      </div>
      <div className="card-body p-0">
        {items.length === 0 ? (
          <p className="text-muted p-3 mb-0">Your cart is empty.</p>
        ) : (
          <>
            <div className="list-group list-group-flush">
              {items.map((item) => (
                <CartItem key={item.id} item={item} />
              ))}
            </div>
            <div className="p-3 border-top">
              <div className="d-flex justify-content-between mb-3">
                <strong>Total:</strong>
                <strong>${totalPrice.toFixed(2)}</strong>
              </div>
              <button className="btn btn-danger w-100" onClick={handleClearCart}>
                Clear Cart
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default Cart;

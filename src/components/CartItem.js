import { useDispatch } from 'react-redux';
import { removeItem, updateQuantity } from '../store/cartSlice';

function CartItem({ item }) {
  const dispatch = useDispatch();

  // TODO 13: Dispatch updateQuantity to increase by 1
  const handleIncrease = () => {
    dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }));
  };

  // TODO 14: Dispatch updateQuantity to decrease by 1
  const handleDecrease = () => {
    dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }));
  };

  // TODO 15: Dispatch removeItem with the item's id
  const handleRemove = () => {
    dispatch(removeItem(item.id));
  };

  return (
    // TODO 16: Display item name, price, quantity with +/- buttons, and Remove button
    <div className="list-group-item">
      <div className="d-flex justify-content-between align-items-center">
        <div>
          <p className="mb-0 fw-semibold">{item.name}</p>
          <small className="text-muted">${(item.price * item.quantity).toFixed(2)}</small>
        </div>
        <div className="d-flex align-items-center gap-2">
          <button className="btn btn-sm btn-secondary" onClick={handleDecrease}>
            −
          </button>
          <span className="mx-1">{item.quantity}</span>
          <button className="btn btn-sm btn-secondary" onClick={handleIncrease}>
            +
          </button>
          <button className="btn btn-sm btn-danger ms-2" onClick={handleRemove}>
            Remove
          </button>
        </div>
      </div>
    </div>
  );
}

export default CartItem;

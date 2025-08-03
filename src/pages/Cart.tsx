import { useCart } from "../Context/CartContext";

const Cart = () => {
  const { cart, dispatch } = useCart();

  const totalPrice = cart.reduce(
    (acc: number, item: any) => acc + item.price * item.quantity,
    0
  );

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4">Your Cart</h2>
      {cart.length === 0 ? (
        <p>No items in cart.</p>
      ) : (
        <div className="space-y-4">
          {cart.map((item: any) => (
            <div
              key={item.id}
              className="border p-4 flex justify-between items-center"
            >
              <div>
                <h3 className="font-semibold">{item.name}</h3>
                <p>
                  ₦{item.price} x {item.quantity}
                </p>
              </div>
              <div className="flex items-center space-x-2">
                <button
                  className="bg-gray-300 px-2 rounded"
                  onClick={() =>
                    dispatch({ type: "DECREMENT", payload: item.id })
                  }
                >
                  -
                </button>
                <span>{item.quantity}</span>
                <button
                  className="bg-gray-300 px-2 rounded"
                  onClick={() =>
                    dispatch({ type: "INCREMENT", payload: item.id })
                  }
                >
                  +
                </button>
                <button
                  className="bg-red-500 text-white px-2 py-1 rounded"
                  onClick={() =>
                    dispatch({ type: "REMOVE_FROM_CART", payload: item.id })
                  }
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
          <h3 className="text-right font-bold text-lg">Total: ₦{totalPrice}</h3>
        </div>
      )}
    </div>
  );
};

export default Cart;

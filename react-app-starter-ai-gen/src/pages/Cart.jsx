import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';

export default function Cart() {
  const { cart, removeFromCart, cartTotal, clearCart } = useCart();

  if (cart.length === 0) {
    return (
      <div className="py-20 text-center">
        <h2 className="text-2xl font-bold mb-4">Your cart is empty</h2>
        <Link to="/products" className="text-blue-600 hover:underline">Go shopping!</Link>
      </div>
    );
  }

  return (
    <div className="py-10">
      <h1 className="text-3xl font-bold mb-8">Your Shopping Cart</h1>
      <div className="space-y-4">
        {cart.map((item) => (
          <div key={item.id} className="flex items-center justify-between border-b pb-4">
            <div className="flex items-center space-x-4">
              <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded" />
              <div>
                <h2 className="text-lg font-semibold">{item.name}</h2>
                <p className="text-gray-600">
                  ${item.price} x {item.quantity}
                </p>
              </div>
            </div>
            <button
              onClick={() => removeFromCart(item.id)}
              className="text-red-500 hover:text-red-700 cursor-pointer"
            >
              Remove
            </button>
          </div>
        ))}
      </div>
      <div className="mt-8 pt-8 border-t flex justify-between items-center">
        <div>
          <p className="text-2xl font-bold">Total: ${cartTotal.toFixed(2)}</p>
        </div>
        <div className="space-x-4">
          <button
            onClick={clearCart}
            className="bg-gray-200 px-6 py-2 rounded hover:bg-gray-300 transition-colors cursor-pointer"
          >
            Clear Cart
          </button>
          <button className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700 transition-colors cursor-pointer">
            Checkout
          </button>
        </div>
      </div>
    </div>
  );
}

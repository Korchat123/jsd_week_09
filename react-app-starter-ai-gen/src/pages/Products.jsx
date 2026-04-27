import { useCart } from '../context/CartContext';

const PRODUCTS = [
  { id: 1, name: 'iPhone 15', price: 999, image: 'https://placehold.co/150' },
  { id: 2, name: 'MacBook Pro', price: 1999, image: 'https://placehold.co/150' },
  { id: 3, name: 'AirPods Pro', price: 249, image: 'https://placehold.co/150' },
  { id: 4, name: 'Apple Watch', price: 399, image: 'https://placehold.co/150' },
];

export default function Products() {
  const { addToCart } = useCart();

  return (
    <div className="py-10">
      <h1 className="text-3xl font-bold mb-8">Our Products</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {PRODUCTS.map((product) => (
          <div key={product.id} className="border rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow">
            <img src={product.image} alt={product.name} className="w-full h-40 object-cover mb-4 rounded" />
            <h2 className="text-xl font-semibold">{product.name}</h2>
            <p className="text-gray-600 mb-4">${product.price}</p>
            <button
              onClick={() => addToCart(product)}
              className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition-colors cursor-pointer"
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

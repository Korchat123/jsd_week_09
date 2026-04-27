import { Link } from "react-router";

export default function Navbar() {
  return (
    <nav className="bg-teal-500 text-white p-4 shadow-md">
      <div className="flex items-center justify-between max-w-4xl mx-auto">
        <ul className="flex gap-4">
          <li>
            <Link to="/" className="hover:text-yellow-400">
              Home
            </Link>
          </li>
          <li>
            <Link to="/about" className="hover:text-yellow-400">
              About
            </Link>
          </li>
          <li>
            <Link to="/products" className="hover:text-yellow-400">
              Products
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}

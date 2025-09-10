import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className={`bg-gray-800 text-white h-screen p-4 transition-all duration-300 ${isOpen ? 'w-64' : 'w-16'}`}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-gray-700 px-2 py-1 rounded mb-4"
      >
        {isOpen ? 'Collapse' : 'Expand'}
      </button>

      <nav className="flex flex-col space-y-4">
        <Link to="/dashboard" className="hover:bg-gray-600 p-2 rounded">
          {isOpen ? 'Product Boards' : 'PB'}
        </Link>

        <Link to="/product-list" className="hover:bg-gray-600 p-2 rounded">
          {isOpen ? 'Product List' : 'PL'}
        </Link>
      </nav>
    </div>
  );
}

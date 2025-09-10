import { useDispatch } from 'react-redux';
import { logout } from '../store/authSlice';
import PrivateRoute from '../utils/PrivateRoute';
import Sidebar from '../components/Sidebar';
import ProductBoard from '../components/ProductBoard';
import ProductList from '../components/ProductList';
import { Routes, Route } from 'react-router-dom';

export default function Dashboard() {
  const dispatch = useDispatch();

  return (
    <PrivateRoute>
      <div className="flex min-h-screen">
        <Sidebar />

        <main className="flex-1 p-6">
          <button
            onClick={() => dispatch(logout())}
            className="bg-red-500 text-white px-4 py-2 rounded mb-4"
          >
            Logout
          </button>

          <Routes>
            <Route path="/" element={<ProductBoard />} />
            <Route path="/product-list" element={<ProductList />} />
          </Routes>
        </main>
      </div>
    </PrivateRoute>
  );
}

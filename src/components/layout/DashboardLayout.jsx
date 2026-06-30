import { Outlet, Navigate } from 'react-router-dom';
import Navbar from './Navbar';
import Sidebar from './Sidebar';
import { useAuth } from '../../context/AuthContext';

export default function DashboardLayout() {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) return <Navigate to="/login" replace />;

  return (
    <div className="page-bg flex flex-col">
      <Navbar />
      <div className="flex max-w-[1600px] mx-auto w-full">
        <Sidebar />
        <main className="flex-1 px-4 sm:px-6 lg:px-10 py-8 min-w-0">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

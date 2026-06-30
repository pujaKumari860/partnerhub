import { createBrowserRouter } from 'react-router-dom';
import MainLayout from '../components/layout/MainLayout';
import DashboardLayout from '../components/layout/DashboardLayout';

import Home from '../pages/Home';
import BrowseRequests from '../pages/BrowseRequests';
import BrowsePeople from '../pages/BrowsePeople';
import { Categories, CategoryDetail } from '../pages/Categories';
import About from '../pages/About';
import Contact from '../pages/Contact';
import Login from '../pages/Login';
import Register from '../pages/Register';
import ForgotPassword from '../pages/ForgotPassword';
import Dashboard from '../pages/Dashboard';
import Profile from '../pages/Profile';
import EditProfile from '../pages/EditProfile';
import CreateRequest from '../pages/CreateRequest';
import MyRequests from '../pages/MyRequests';
import RequestDetails from '../pages/RequestDetails';
import UserProfile from '../pages/UserProfile';
import Messages from '../pages/Messages';
import Notifications from '../pages/Notifications';
import SavedItems from '../pages/SavedItems';
import Settings from '../pages/Settings';
import AdminDashboard from '../pages/AdminDashboard';
import { PrivacyPolicy, Terms, NotFound } from '../pages/LegalPages';

export const router = createBrowserRouter([
  {
    element: <MainLayout />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/browse-requests', element: <BrowseRequests /> },
      { path: '/browse-people', element: <BrowsePeople /> },
      { path: '/categories', element: <Categories /> },
      { path: '/categories/:id', element: <CategoryDetail /> },
      { path: '/about', element: <About /> },
      { path: '/contact', element: <Contact /> },
      { path: '/login', element: <Login /> },
      { path: '/register', element: <Register /> },
      { path: '/forgot-password', element: <ForgotPassword /> },
      { path: '/requests/:id', element: <RequestDetails /> },
      { path: '/users/:id', element: <UserProfile /> },
      { path: '/privacy-policy', element: <PrivacyPolicy /> },
      { path: '/terms', element: <Terms /> },
      { path: '/admin', element: <AdminDashboard /> },
      { path: '*', element: <NotFound /> },
    ],
  },
  {
    element: <DashboardLayout />,
    children: [
      { path: '/dashboard', element: <Dashboard /> },
      { path: '/profile', element: <Profile /> },
      { path: '/edit-profile', element: <EditProfile /> },
      { path: '/create-request', element: <CreateRequest /> },
      { path: '/my-requests', element: <MyRequests /> },
      { path: '/messages', element: <Messages /> },
      { path: '/notifications', element: <Notifications /> },
      { path: '/saved', element: <SavedItems /> },
      { path: '/settings', element: <Settings /> },
    ],
  },
]);

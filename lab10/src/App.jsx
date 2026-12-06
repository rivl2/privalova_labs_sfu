import { useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';

import Header from './components/layout/Header';
import Footer from './components/layout/Footer';

import Home from './pages/public/Home';
import Services from './pages/public/Services';
import ServiceDetails from './pages/public/ServiceDetails';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import Profile from './pages/customer/Profile';
import MyOrders from './pages/customer/MyOrders';
import Booking from './pages/customer/Booking';
import Admin from './pages/admin/Admin';
import ProtectedRoute from './components/common/ProtectedRoute';

// Автоматическая прокрутка наверх при смене страницы
function ScrollToTop() {
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    // если в адресе есть #якорь — прокручиваем к нему
    if (hash) {
      const element = document.getElementById(hash.slice(1));
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    // иначе — наверх страницы
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname, hash, key]);

  return null;
}

function App() {
  return (
    <>
      <ScrollToTop />

      {/* Общая шапка для всех страниц */}
      <Header />

      {/* Маршруты приложения */}
      <Routes>
        <Route
          path="/"
          element={<Home />}
        />

        <Route path="/services/:id" element={<ServiceDetails />} />

        <Route
          path="/services"
          element={<Services />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
        <Route path="/orders" element={<ProtectedRoute role="user"><MyOrders /></ProtectedRoute>} />
        <Route path="/booking" element={<ProtectedRoute role="user"><Booking /></ProtectedRoute>} />
        <Route path="/admin" element={<ProtectedRoute role="admin"><Admin /></ProtectedRoute>} />

        {/* Несуществующие страницы */}
        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />
      </Routes>

      {/* Общий подвал */}
      <Footer />
    </>
  );
}

export default App;
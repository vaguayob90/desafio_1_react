import { Routes, Route, Navigate } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { PizzaProvider } from './context/PizzaContext';
import { UserProvider } from './context/UserContext';
import Navbar from './Navbar';
import Home from './Home';
import RegisterPage from './RegisterPage';
import LoginPage from './LoginPage';
import Cart from './Cart';
import Pizza from './Pizza';
import Profile from './Profile';
import NotFound from './NotFound';
import Footer from './Footer';
import { useContext } from 'react';
import { UserContext } from './context/UserContext';
import 'bootstrap/dist/css/bootstrap.min.css';

// Componente para rutas protegidas
const ProtectedRoute = ({ children }) => {
  const { token } = useContext(UserContext);
  return token ? children : <Navigate to="/login" />;
};

// Componente para rutas públicas (login/register)
const PublicRoute = ({ children }) => {
  const { token } = useContext(UserContext);
  return !token ? children : <Navigate to="/" />;
};

function App() {
  return (
    <UserProvider>
      <PizzaProvider>
        <CartProvider>
          <div className="d-flex flex-column min-vh-100 min-vw-100">
            <Navbar />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route
                path="/register"
                element={
                  <PublicRoute>
                    <RegisterPage />
                  </PublicRoute>
                }
              />
              <Route
                path="/login"
                element={
                  <PublicRoute>
                    <LoginPage />
                  </PublicRoute>
                }
              />
              <Route path="/cart" element={<Cart />} />
              <Route path="/pizza/:id" element={<Pizza />} />
              <Route
                path="/profile"
                element={
                  <ProtectedRoute>
                    <Profile />
                  </ProtectedRoute>
                }
              />
              <Route path="*" element={<NotFound />} />
            </Routes>
            <Footer />
          </div>
        </CartProvider>
      </PizzaProvider>
    </UserProvider>
  );
}

export default App;
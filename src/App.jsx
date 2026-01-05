import { Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { PizzaProvider } from './context/PizzaContext';
import Navbar from './Navbar';
import Home from './Home';
import RegisterPage from './RegisterPage';
import LoginPage from './LoginPage';
import Cart from './Cart';
import Pizza from './Pizza';
import Profile from './Profile';
import NotFound from './NotFound';
import Footer from './Footer';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  return (
    <PizzaProvider>
      <CartProvider>
        <div className="d-flex flex-column min-vh-100 min-vw-100">
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/pizza/:id" element={<Pizza />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
          <Footer />
        </div>
      </CartProvider>
    </PizzaProvider>
  );
}

export default App;
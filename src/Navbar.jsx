import { Link } from 'react-router-dom';

const Navbar = () => {
  const total = 25000;
  const token = false;

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark text-white px-4">
      <Link className="navbar-brand" to="/">Pizzería Mamma Mia!</Link>

      <div className="d-flex gap-2">
        <Link to="/" className="btn btn-outline-light btn-sm">🍕 Home</Link>

        {/* Renderizado condicional según el token */}
        {token ? (
          <>
            <Link to="/profile" className="btn btn-outline-light btn-sm">🔓 Profile</Link>
            <button className="btn btn-outline-light btn-sm">🔒 Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" className="btn btn-outline-light btn-sm">🔐 Login</Link>
            <Link to="/register" className="btn btn-outline-light btn-sm">🔐 Register</Link>
          </>
        )}
      </div>

      {/* Botón Total formateado */}
      <div className="ms-auto">
        <Link to="/cart" className="btn btn-outline-info btn-sm">
          🛒 Total: ${total.toLocaleString()}
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
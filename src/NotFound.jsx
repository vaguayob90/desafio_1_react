import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="container mt-5 text-center mb-5 pb-20">
      <div className="card mx-auto" style={{ maxWidth: '600px' }}>
        <div className="card-body">
          <h1 className="display-1">404</h1>
          <h2 className="card-title mb-4">Página no encontrada</h2>
          <p className="card-text">
            Lo sentimos, la página que buscas no existe.
          </p>
          <Link to="/" className="btn btn-dark mt-3">
            Volver al Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;

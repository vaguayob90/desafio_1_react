import React from 'react';

const Profile = () => {
  return (
    <div className="container mt-5 mb-5 pb-20">
      <div className="card mx-auto" style={{ maxWidth: '500px' }}>
        <div className="card-body text-center">
          <h2 className="card-title mb-4">Perfil de Usuario</h2>
          <p className="card-text">
            <strong>Email:</strong> usuario@pizzeria.com
          </p>
          <button className="btn btn-dark mt-3">Cerrar Sesión</button>
        </div>
      </div>
    </div>
  );
};

export default Profile;

import React, { useContext, useEffect, useState } from 'react';
import { UserContext } from './context/UserContext';

const Profile = () => {
  const { email, logout, getProfile } = useContext(UserContext);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let isMounted = true;

    const loadProfile = async () => {
      setLoading(true);
      setError('');
      const result = await getProfile();
      if (isMounted && !result.ok) {
        setError(result.error || 'No se pudo cargar el perfil.');
      }
      if (isMounted) {
        setLoading(false);
      }
    };

    loadProfile();

    return () => {
      isMounted = false;
    };
  }, [getProfile]);

  return (
    <div className="container mt-5 mb-5 pb-20">
      <div className="card mx-auto" style={{ maxWidth: '500px' }}>
        <div className="card-body text-center">
          <h2 className="card-title mb-4">Perfil de Usuario</h2>
          {loading && <p className="text-muted">Cargando perfil...</p>}
          {error && <p className="text-danger">{error}</p>}
          <p className="card-text">
            <strong>Email:</strong> {email || 'usuario@pizzeria.com'}
          </p>
          <button onClick={logout} className="btn btn-dark mt-3">Cerrar Sesión</button>
        </div>
      </div>
    </div>
  );
};

export default Profile;

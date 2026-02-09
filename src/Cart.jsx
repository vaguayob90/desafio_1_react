import { useContext, useState } from 'react';
import { CartContext } from './context/CartContext';
import { UserContext } from './context/UserContext';

const Cart = () => {
  const { cart, increaseQuantity, decreaseQuantity, getTotal } = useContext(CartContext);
  const { token } = useContext(UserContext);
  const [status, setStatus] = useState({ type: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleCheckout = async () => {
    if (!token || cart.length === 0) {
      return;
    }

    setIsSubmitting(true);
    setStatus({ type: '', message: '' });

    try {
      const res = await fetch('http://localhost:5000/api/checkouts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ cart }),
      });

      const data = await res.json();

      if (!res.ok) {
        setStatus({ type: 'danger', message: data?.error || 'No se pudo completar la compra.' });
        return;
      }

      setStatus({ type: 'success', message: data?.message || 'Compra realizada con exito!' });
    } catch (error) {
      setStatus({ type: 'danger', message: 'Error de red al completar la compra.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container my-5 w-60">
      <h3 className="mb-4">Detalles del pedido:</h3>
      <div className="bg-light p-3 border rounded">
        {cart.length === 0 ? (
          <p className="text-center">El carrito está vacío</p>
        ) : (
          <>
            {cart.map((pizza) => (
              <div key={pizza.id} className="d-flex justify-content-between align-items-center py-2 border-bottom">
                <div className="d-flex align-items-center gap-2">
                  <img src={pizza.img} alt={pizza.name} style={{ width: '50px', borderRadius: '5px' }} />
                  <h6 className="mb-0 text-capitalize">{pizza.name}</h6>
                </div>

                <div className="d-flex align-items-center gap-2">
                  <span className="text-success fw-bold">${(pizza.price * pizza.count).toLocaleString()}</span>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => decreaseQuantity(pizza.id)}
                  >
                    -
                  </button>
                  <span className="fw-bold">{pizza.count}</span>
                  <button
                    className="btn btn-primary btn-sm"
                    onClick={() => increaseQuantity(pizza.id)}
                  >
                    +
                  </button>
                </div>
              </div>
            ))}

            <div className="mt-4">
              <h2 className="fw-bold">Total: ${getTotal().toLocaleString()}</h2>
              {status.message && (
                <div className={`alert alert-${status.type} mt-3`} role="alert">
                  {status.message}
                </div>
              )}
              <button
                className="btn btn-dark mt-2"
                disabled={!token || isSubmitting || cart.length === 0}
                onClick={handleCheckout}
              >
                {isSubmitting ? 'Procesando...' : 'Pagar'}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Cart;
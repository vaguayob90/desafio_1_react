import React, { useState, useEffect, useContext } from 'react';
import { useParams } from 'react-router-dom';
import { PizzaContext } from './context/PizzaContext';
import { CartContext } from './context/CartContext';

const Pizza = () => {
  const [pizza, setPizza] = useState(null);
  const { id } = useParams();
  const { getPizzaById } = useContext(PizzaContext);
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    const fetchPizza = async () => {
      const data = await getPizzaById(id);
      setPizza(data);
    };
    fetchPizza();
  }, [id, getPizzaById]); // Removemos getPizzaById de las dependencias para evitar warning

  const handleAddToCart = () => {
    if (pizza) {
      addToCart(pizza);
    }
  };

  // Renderizado condicional: Si pizza es null (aún cargando), no mostramos la tarjeta
  if (!pizza) {
    return <div className="text-center mt-5">Cargando pizza...</div>;
  }

  return (
    <div className="container mt-5 d-flex justify-content-center">
      <div className="card mb-3" style={{ maxWidth: '800px' }}>
        <div className="row g-0">
          <div className="col-md-5">
            <img
              src={pizza.img}
              className="img-fluid rounded-start h-100 object-fit-cover"
              alt={pizza.name}
            />
          </div>
          <div className="col-md-7">
            <div className="card-body">
              <h1 className="card-title text-capitalize">{pizza.name}</h1>
              <hr />
              <p className="card-text">{pizza.desc}</p>

              <p className="card-text"><strong>Ingredientes:</strong></p>
              <ul className="list-unstyled">
                {pizza.ingredients.map((ing, i) => (
                  <li key={i}>🍕 {ing}</li>
                ))}
              </ul>

              <div className="d-flex justify-content-between align-items-center mt-4">
                <h2 className="mb-0">Precio: ${pizza.price.toLocaleString()}</h2>
                <button className="btn btn-dark" onClick={handleAddToCart}>Añadir 🛒</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Pizza;
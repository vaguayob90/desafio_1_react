import React, { useContext } from 'react';
import { PizzaContext } from './context/PizzaContext';
import Header from './Header';
import CardPizza from './CardPizza';

const Home = () => {
  const { pizzas, loading } = useContext(PizzaContext);

  if (loading) {
    return (
      <>
        <Header />
        <div className="container my-5 text-center">
          <p>Cargando pizzas...</p>
        </div>
      </>
    );
  }

  return (
    <>
      <Header />
      <div className="container my-5">
        <div className="row">
          {/* Mapeamos el estado 'pizzas' que ahora viene del Context */}
          {pizzas.map((pizza) => (
            <div className="col-md-4 mb-4" key={pizza.id}>
              <CardPizza
                id={pizza.id}
                name={pizza.name}
                price={pizza.price}
                ingredients={pizza.ingredients}
                img={pizza.img}
              />
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Home;
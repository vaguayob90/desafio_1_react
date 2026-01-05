import { createContext, useState, useEffect } from 'react';

// eslint-disable-next-line react-refresh/only-export-components
export const PizzaContext = createContext();

export const PizzaProvider = ({ children }) => {
  const [pizzas, setPizzas] = useState([]);
  const [loading, setLoading] = useState(true);

  // Función para obtener todas las pizzas
  const getPizzas = async () => {
    try {
      setLoading(true);
      const res = await fetch('http://localhost:5000/api/pizzas');
      const data = await res.json();
      setPizzas(data);
    } catch (error) {
      console.error('Error al obtener las pizzas:', error);
    } finally {
      setLoading(false);
    }
  };

  // Función para obtener una pizza específica por ID
  const getPizzaById = async (id) => {
    try {
      const res = await fetch(`http://localhost:5000/api/pizzas/${id}`);
      const data = await res.json();
      return data;
    } catch (error) {
      console.error('Error al obtener la pizza:', error);
      return null;
    }
  };

  // Cargar pizzas al montar el componente
  useEffect(() => {
    getPizzas();
  }, []);

  return (
    <PizzaContext.Provider
      value={{
        pizzas,
        loading,
        getPizzas,
        getPizzaById,
      }}
    >
      {children}
    </PizzaContext.Provider>
  );
};

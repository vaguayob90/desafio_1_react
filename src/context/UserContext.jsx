import { createContext, useState } from 'react';

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [token, setToken] = useState(null);
  const [email, setEmail] = useState('');

  const login = (userEmail) => {
    setToken(true);
    setEmail(userEmail);
  };

  const logout = () => {
    setToken(null);
    setEmail('');
  };

  return (
    <UserContext.Provider value={{ token, email, login, logout }}>
      {children}
    </UserContext.Provider>
  );
};

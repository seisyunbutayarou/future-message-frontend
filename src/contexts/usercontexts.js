// src/contexts/UserContext.js
import { useState } from "react";
import { createContext } from "react";

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [userId, setUserId] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <UserContext.Provider value={{ userId, setUserId, isLoggedIn, setIsLoggedIn }}>
      {children}
    </UserContext.Provider>
  );
};

import React, { createContext, useContext, useState } from 'react';


const GlobalContext = createContext();


export const GlobalProvider = ({ children }) => {
   const BASE_URL_JAVA ="http://localhost:8302/api";
  const getTodayDate = () => {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0"); 
    const day = String(today.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
};


  return (
    <GlobalContext.Provider value={{getTodayDate,BASE_URL_JAVA }}>
      {children}
    </GlobalContext.Provider>
  );
};

export const useGlobalContext = () => {
  const context = useContext(GlobalContext);
  return context;
};
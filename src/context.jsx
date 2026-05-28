// importing the createContext function from React to create a new context
import { createContext, useContext } from "react";

// creating a new context called GlobalContext
export const GlobalContext = createContext();

// creating a custom hook called useGlobalContext to easily access the context values
export const useGlobalContext = () => useContext(GlobalContext);

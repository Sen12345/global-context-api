/* importing the useState hook from React to manage state in the 
AppContext component */
import { useState } from "react";
import { people as data } from "./data";
/* importing the GlobalContext from the context.jsx file to provide the 
 context values to the children components */
import { GlobalContext } from "./context.jsx";

/* creating the AppContext component which will wrap the children components */
const AppContext = ({ children }) => {
  /* initializing the person state with default values for name, age, and location */
  const [people, setPeople] = useState(data);
  const [person, setPerson] = useState({
    name: "",
    age: "",
    location: "",
  });

  return (
    /* Returning the GlobalContext.Provider component to provide the person state and */
    <GlobalContext.Provider value={{ people, setPeople, person, setPerson }}>
      {children}
    </GlobalContext.Provider>
  );
};
// Exporting the AppContext component as the default export of this module
export default AppContext;

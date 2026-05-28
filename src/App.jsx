import { useGlobalContext } from "./context.jsx";
import { people as defaultPeople } from "./data";
import "./index.css";

/*This file is the main component of the application. 
It imports the useGlobalContext hook from the context.jsx 
file and uses it to access the person and people state variables, 
 as well as the setPerson and setPeople functions. The component 
renders a form to add a new person and a list of all people in the global context.*/
// The App component is defined as a function that returns JSX to render the UI
function App() {
  /*
  Using the useGlobalContext hook to access the person and people state variables,
  as well as the setPerson and setPeople functions from the global context
  */
  const { person, setPerson, people, setPeople } = useGlobalContext();
  const { name, age, location } = person;
  // Creating a new person object with the values from the person state variable
  const newPerson = {
    id: new Date().getTime(),
    name: name,
    age: age,
    location: location,
  };
  /*Function to add a new person to the people state variable and reset the person 
  state variable*/
  const addPerson = () => {
    setPeople([...people, newPerson]);
    setPerson({ name: "", age: "", location: "" });
  };
  /*Function to reset the people state variable to the default people array*/
  const resetPeople = () => {
    setPeople([...defaultPeople]);
  };
  // Returning the JSX to render the form and the list of people
  return (
    <>
      <section>
        <h2>Global Context Example</h2>
        <h3>Add A New Person</h3>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            addPerson();
          }}
        >
          <input
            type="text"
            placeholder="Name"
            value={name || ""}
            onChange={(e) => setPerson({ ...person, name: e.target.value })}
          />
          <input
            type="number"
            placeholder="Age"
            value={age || ""}
            onChange={(e) => setPerson({ ...person, age: e.target.value })}
          />
          <input
            type="text"
            placeholder="Location"
            value={location || ""}
            onChange={(e) => setPerson({ ...person, location: e.target.value })}
          />
          <button type="submit">Add Person</button>
          <button type="button" onClick={resetPeople}>
            Reset
          </button>
        </form>
      </section>
      <section id="center">
        {/*Mapping through the people array to display each person*/}
        {people.map((person) => {
          const { id, name, age, location } = person;
          return (
            /*providing the key prop with the id of each person to help React 
            identify which items have changed, are added, or are removed*/
            <div key={id} className="person">
              <p>{name}</p>
              <p>Age: {age}</p>
              <p>Location: {location}</p>
            </div>
          );
        })}
      </section>
    </>
  );
}

export default App;

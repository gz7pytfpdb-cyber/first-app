import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);
  //  questa sintassi viene definita JSX sembra html ma non lo è!!!
  // in jsx esiste anche il tag vuoto <> </>  viene chiamato react fragment
  // queste espressioni devono essere sempre contenute da un unico padre, e per trovare un tag html che non
  // rompesse il cazzo allora hanno inventato il react fragment ( <> </>)
  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <h2>
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ex laborum veniam at vero aliquam dignissimos mollitia quod dicta doloremque debitis eveniet
          quas dolore magni quis, maiores nisi nobis voluptas autem?
        </h2>
        <button onClick={() => setCount((count) => count + 1)}>count is {count}</button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">Click on the Vite and React logos to learn more</p>
    </>
  );
}

export default App;

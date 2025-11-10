// implement a number counter with '+' and '-'
// optional, implement an api call and console log the response

import { useEffect, useState } from 'react';
import './App.css';

function App() {
  const [ numberState, setNumberState ] = useState<number>(0);
  useEffect(() => {
      console.log("component loaded");
    }, [numberState, setNumberState]
  )
  return (
    <div className="weather-container">
      <p> Hello World </p>
      <p> { numberState } </p>
    </div>
  );
}

export default App;
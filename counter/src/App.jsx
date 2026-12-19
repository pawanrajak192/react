import React, { useState } from 'react';

const App = () => {
  const [count , setcount ]= useState(0);
  const increament =()=> setcount((prev)=> prev+100);
  const derement =()=> setcount((prev)=> prev-9);
 const reset = ()=> setcount(0);
  return (
    <div>
      <h1> Counter App</h1>
      <h2>{count}</h2>
      <button onClick={increament}>Increament(+)</button>
      <button onClick={derement}>Derement(-)</button>
      <button onClick={reset}>Reset</button>

    </div>
  );
};

export default App;

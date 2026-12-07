
import React, { useState } from "react";

// Child component
const Child = React.memo(function Child({ name }) {

  console.log("Child component rendered");

  return (
    <div>
      <h2>Hello, {name}!</h2>
    </div>
  );
});

// Parent component
function Comp21() {

  const [count, setCount] = useState(0);

  return (
    <div>
      <h1>Parent Component</h1>

      <h2>Counter: {count}</h2>

      <button onClick={() => setCount(count + 1)}>
        Increase Counter
      </button>

      <hr />

      <Child name="Salomon" />

    </div>
  );
}

export default Comp21;

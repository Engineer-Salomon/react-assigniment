
import React, { useState } from "react";

// Heavy calculation component
const HeavyCalculation = React.memo(function HeavyCalculation({ number }) {

  console.log("Heavy calculation component rendered");

  let result = 0;

  // Simulating a heavy calculation
  for (let i = 0; i < 1000000; i++) {
    result += number;
  }

  return (
    <div>
      <h3>Calculation Result</h3>

      <p>{result}</p>
    </div>
  );
});

// Parent component
function Comp23() {

  const [count, setCount] = useState(1);

  const [message, setMessage] = useState("");

  return (
    <div>
      <h1>Heavy Calculation Example</h1>

      <button onClick={() => setCount(count + 1)}>
        Change Number
      </button>

      <button onClick={() => setMessage("Hello React!")}>
        Change Message
      </button>

      <p>Number: {count}</p>

      <p>{message}</p>

      <hr />

      <HeavyCalculation number={count} />
    </div>
  );
}

export default Comp23;

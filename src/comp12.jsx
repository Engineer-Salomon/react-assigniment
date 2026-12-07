
import React, { useState } from "react";

function Comp12() {
  // Create state
  const [name, setName] = useState("");

  return (
    <div>
      <h2>Controlled Form</h2>

      <form>
        <label>Enter your name:</label>

        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Type your name"
        />
      </form>

      <h3>Entered value: {name}</h3>
    </div>
  );
}

export default Comp12;

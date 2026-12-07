import { useState } from "react";

function Comp9() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    console.log("User Information:");
    console.log("Name:", name);
    console.log("Email:", email);
  }

  return (
    <div>
      <h1>User Registration Form</h1>

      <form onSubmit={handleSubmit}>
        <label>Name:</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter your name"
        />

        <br /><br />

        <label>Email:</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
        />

        <br /><br />

        <button type="submit">
          Submit
        </button>
      </form>
      
    </div>
  );
}

export default Comp9;
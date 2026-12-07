
import React, { useState } from "react";

function Comp26() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [phone, setPhone] = useState("");

  function handleSubmit(e) {

    e.preventDefault();

    // Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Phone validation
    const phonePattern = /^\d+$/;

    if (!emailPattern.test(email)) {
      alert("Please enter a valid email!");
      return;
    }

    if (!phonePattern.test(phone)) {
      alert("Phone number must contain only digits!");
      return;
    }

    alert("Lecturer registered successfully!");

    console.log({
      name,
      email,
      subject,
      phone
    });
  }

  return (
    <div>
      <h1>Lecturer Registration</h1>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <br /><br />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <br /><br />

        <input
          type="text"
          placeholder="Subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          required
        />

        <br /><br />

        <input
          type="tel"
          placeholder="Phone Number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
        />

        <br /><br />

        <button type="submit">
          Register Lecturer
        </button>

      </form>
    </div>
  );
}

export default Comp26;

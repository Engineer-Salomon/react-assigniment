
import React, { useState } from "react";

function Comp27() {

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [studentId, setStudentId] = useState("");
  const [dob, setDob] = useState("");

  function handleSubmit(e) {

    e.preventDefault();

    // Student ID validation
    const idPattern = /^[a-zA-Z0-9]+$/;

    if (!idPattern.test(studentId)) {
      alert("Student ID must contain only letters and numbers!");
      return;
    }

    alert("Student registered successfully!");

    console.log({
      firstName,
      lastName,
      email,
      studentId,
      dob
    });
  }

  return (
    <div>
      <h1>Student Registration</h1>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="First Name"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
          required
        />

        <br /><br />

        <input
          type="text"
          placeholder="Last Name"
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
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
          placeholder="Student ID"
          value={studentId}
          onChange={(e) => setStudentId(e.target.value)}
          required
        />

        <br /><br />

        <input
          type="date"
          value={dob}
          onChange={(e) => setDob(e.target.value)}
          required
        />

        <br /><br />

        <button type="submit">
          Register Student
        </button>

      </form>
    </div>
  );
}

export default Comp27;

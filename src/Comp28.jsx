
import React, { useState } from "react";

function Comp28() {

  const [name, setName] = useState("");
  const [license, setLicense] = useState("");
  const [phone, setPhone] = useState("");
  const [vehicle, setVehicle] = useState("");

  function handleSubmit(e) {

    e.preventDefault();

    const phonePattern = /^\d+$/;

    if (!phonePattern.test(phone)) {
      alert("Phone number must contain only digits!");
      return;
    }

    alert("Driver registered successfully!");

    console.log({
      name,
      license,
      phone,
      vehicle
    });
  }

  return (
    <div>
      <h1>Driver Registration</h1>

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
          type="text"
          placeholder="License Number"
          value={license}
          onChange={(e) => setLicense(e.target.value)}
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

        <select
          value={vehicle}
          onChange={(e) => setVehicle(e.target.value)}
          required
        >
          <option value="">Select Vehicle Type</option>

          <option value="Car">Car</option>

          <option value="Truck">Truck</option>

          <option value="Motorcycle">Motorcycle</option>

        </select>

        <br /><br />

        <button type="submit">
          Register Driver
        </button>

      </form>
    </div>
  );
}

export default Comp28;

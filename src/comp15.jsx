
import React, { useState } from "react";
import "./App.css";

function Comp15() {
  // Available options
  const options = [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Python",
    "Java"
  ];

  // Store selected options
  const [selected, setSelected] = useState([]);

  // Handle checkbox changes
  const handleChange = (e) => {
    const { value, checked } = e.target;

    if (checked) {
      // Add selected option
      setSelected([...selected, value]);
    } else {
      // Remove unselected option
      setSelected(
        selected.filter((item) => item !== value)
      );
    }
  };

  return (
    <div className="container">
      <div className="form">
        <h2>Select Your Skills</h2>
        <p>You can select multiple options.</p>

        {/* Checkbox inputs */}
        {options.map((option) => (
          <label key={option} className="checkbox">
            <input
              type="checkbox"
              value={option}
              checked={selected.includes(option)}
              onChange={handleChange}
            />

            {option}
          </label>
        ))}

        <hr />

        {/* Display selected options */}
        <h3>Selected Options:</h3>

        {selected.length > 0 ? (
          <ul>
            {selected.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        ) : (
          <p>No options selected yet.</p>
        )}

        <p>Total selected: {selected.length}</p>
      </div>
    </div>
  );
}

export default Comp15;

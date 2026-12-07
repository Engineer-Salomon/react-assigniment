
import React, { useState } from "react";

function Comp30() {

  const [moduleName, setModuleName] = useState("");
  const [moduleCode, setModuleCode] = useState("");
  const [description, setDescription] = useState("");
  const [credits, setCredits] = useState("");

  function handleSubmit(e) {

    e.preventDefault();

    // Check whether credits is numeric
    if (credits.trim() === "" || !/^\d+(\.\d+)?$/.test(credits)) {
      alert("Credits must be a numeric value!");
      return;
    }

    alert("Module registered successfully!");

    console.log({
      moduleName,
      moduleCode,
      description,
      credits: Number(credits)
    });
  }

  return (
    <div>
      <h1>Module Registration</h1>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Module Name"
          value={moduleName}
          onChange={(e) => setModuleName(e.target.value)}
          required
        />

        <br /><br />

        <input
          type="text"
          placeholder="Module Code"
          value={moduleCode}
          onChange={(e) => setModuleCode(e.target.value)}
          required
        />

        <br /><br />

        <textarea
          placeholder="Module Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />

        <br /><br />

        <input
          type="number"
          placeholder="Credits"
          value={credits}
          onChange={(e) => setCredits(e.target.value)}
          required
          min="0"
          step="any"
        />

        <br /><br />

        <button type="submit">
          Register Module
        </button>

      </form>
      <h1>Thank You !!!!!!!!!!!!</h1>
    </div>
  );
}

export default Comp30;

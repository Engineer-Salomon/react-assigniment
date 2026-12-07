
import React, { useState } from "react";

function Comp29() {

  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [isbn, setIsbn] = useState("");
  const [year, setYear] = useState("");

  function handleSubmit(e) {

    e.preventDefault();

    // Four-digit year validation
    const yearPattern = /^\d{4}$/;

    if (!yearPattern.test(year)) {
      alert("Published Year must contain exactly 4 digits!");
      return;
    }

    alert("Book registered successfully!");

    console.log({
      title,
      author,
      isbn,
      year
    });
  }

  return (
    <div>
      <h1>Book Registration</h1>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Book Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <br /><br />

        <input
          type="text"
          placeholder="Author"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          required
        />

        <br /><br />

        <input
          type="text"
          placeholder="ISBN"
          value={isbn}
          onChange={(e) => setIsbn(e.target.value)}
          required
        />

        <br /><br />

        <input
          type="text"
          placeholder="Published Year"
          value={year}
          onChange={(e) => setYear(e.target.value)}
          required
        />

        <br /><br />

        <button type="submit">
          Register Book
        </button>

      </form>
    </div>
  );
}

export default Comp29;


import { useState } from "react";

function Comp10() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      <button onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? "Close Menu ▲" : "Open Menu ▼"}
      </button>

      {isOpen && (
        <ul>
          <li>Home</li>
          <li>About</li>
          <li>Services</li>
          <li>Contact</li>
        </ul>
      )}
      
    </div>
  );
}

export default Comp10;

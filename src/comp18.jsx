
import { Link } from "react-router-dom";

function Comp18() {
  return (
    <nav>
      <h2>My Website</h2>

      <Link to="/">Home</Link>

      <Link to="/about">About</Link>

      <Link to="/contact">Contact</Link>
    </nav>
  );
}

export default Comp18;

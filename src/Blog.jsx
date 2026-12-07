
import { Outlet, Link } from "react-router-dom";

function Blog() {
  return (
    <div>
      <h1>My Blog</h1>

      <p>Welcome to my blog website.</p>

      <h2>Available Posts</h2>

      <ul>
        <li>
          <Link to="/blog/1">Post 1</Link>
        </li>

        <li>
          <Link to="/blog/2">Post 2</Link>
        </li>

        <li>
          <Link to="/blog/3">Post 3</Link>
        </li>
      </ul>

      <hr />

      <Outlet />
    </div>
  );
}

export default Blog;

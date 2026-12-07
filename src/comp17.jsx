
import { useParams } from "react-router-dom";

function Comp17() {

  const { id } = useParams();

  return (
    <div>
      <h1>Product Details</h1>

      <p>Product ID: {id}</p>

    </div>
  );
}

export default Comp17;

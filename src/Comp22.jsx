
import React, { useState } from "react";

// Memoized list component
const ItemList = React.memo(function ItemList({ items }) {

  console.log("ItemList rendered");

  return (
    <div>
      <h3>My Items</h3>

      <ul>
        {items.map((item) => (
          <li key={item.id}>{item.name}</li>
        ))}
      </ul>
    </div>
  );
});

// Main component
function Comp22() {

  const [count, setCount] = useState(0);

  // Items do not change when the counter changes
 const items = useMemo(() => [
  { id: 1, name: "Java" },
  { id: 2, name: "Python" },
  { id: 3, name: "React" }
], []);

  return (
    <div>
      <h1>Counter Example</h1>

      <h2>Count: {count}</h2>

      <button onClick={() => setCount(count + 1)}>
        Increase
      </button>

      <hr />

      <ItemList items={items} />
    </div>
  );
}

export default Comp22;


import React, { useState, useEffect } from "react";

// Static component
const StaticUI = React.memo(function StaticUI() {

  console.log("Static UI rendered");

  return (
    <div>
      <h1>My Dashboard</h1>

      <p>Welcome to my application.</p>

      <p>This information does not change.</p>
    </div>
  );
});

// Main component
function Comp25() {

  const [time, setTime] = useState(new Date());

  useEffect(() => {

    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    // Cleanup function
    return () => clearInterval(timer);

  }, []);

  return (
    <div>
      <StaticUI />

      <hr />

      <h2>Current Time</h2>

      <h1>{time.toLocaleTimeString()}</h1>

    </div>
  );
}

export default Comp25;

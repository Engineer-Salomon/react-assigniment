import { useState } from "react";

function Comp6() {
  const [isOn, setIsOn] = useState(false);

  return (
   <> <button onClick={() => setIsOn(!isOn)}>
      {isOn ? "ON" : "OFF"}
    </button></>
  );
}

export default Comp6;
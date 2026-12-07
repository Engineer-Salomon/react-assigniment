
import {useState} from "react";
function Comp7 (){
    const [count, setCount]=useState(0);
   const set1 = () => {setCount(count+1);}
   const set3 = () => {setCount(count -count);}
   const set2= () => {setCount(count-1);
}

    return(
           <>
            <h1>{count}</h1>
            <button onClick={set1}>Increment</button>
            <button style ={{margin:"23px"}} onClick={set3}>Reset</button>
            <button onClick={set2}>Decrement</button>
            
            </>
    );
}
export default Comp7;
// import Comp4module from "./Comp4.module.css";
const Comp4module1 = {
    border:"solid 2px black",
    backgroundColor: "cyan",
    width:"400px",
    margin:"5px"
};

    const Comp4module2 = {
            border:"solid 2px black",
            backgroundColor: "green",
            width:"400px",
            margin:"5px"
        };
        

function Comp4({name,age,email,bolo}){
    
 return (
    <div className="n" style={bolo==0?Comp4module1:Comp4module2}>
    <ol>
        <li>Name:{name}</li>
        <li>Age:{age}</li>
        <li>Email:{email}</li>
    </ol>
    
    </div>

 )   
}


export default Comp4
function Comp5(){
const myhobbies=[
        "Swimming",
        "Dancing",
        "Gaming",
        "Eating",
        "Cooking",
        "Walking",
        "Reading",
        "Playing Football",
        "Listening to Music",
        "Coding",
        "Travelling"
                ];

    return(
           <ol>
            {myhobbies.map((item)=> (<li>{item}</li>))}
            
           </ol>
          
          );
}
export default Comp5
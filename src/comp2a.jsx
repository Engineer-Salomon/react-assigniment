

function Comp2(){
     const myhobbies=["Swimming","Dancing","Gaming","Eating","Cooking","Walking","Reading",
    "Playing Football",
    "Listening to Music",
    "Coding",
    "Travelling"];
    return (
        <ul>
    {myhobbies.map((hobby,index)=> (<Child key={index} name={hobby}/>))}
   </ul> );
}
export default Comp2
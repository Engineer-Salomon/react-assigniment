function Fulltime(){
    let today = new Date();
   
    return(
        <>
        <h1>Welcome to the professors</h1>
        <p>
            The to days date is : {`${today.getFullYear()}-${today.getMonth()}-${today.getDate()}
              ${today.getDay()}-${today.getHours()}:${today.getMinutes()}`}
        </p>
        
        </>
    );
}


export default Fulltime

function Comp3({color,text,textcolor,fontsize,width}){
                 let ibara={backgroundColor:color,
                 fontSize:fontsize,
                 color:textcolor,
                width:width};
          

   
    return (
       <> <button style={ibara}>{text}</button>
        </>
    )
   
}export default Comp3
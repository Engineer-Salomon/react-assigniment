import Fulltime from "./comp1.jsx";
import Child from "./comp2b.jsx";
import Comp3 from "./comp3.jsx";
import Comp4 from "./comp4.jsx";
import Comp5 from "./Comp5.jsx";
import Comp6 from "./comp6.jsx";
import Comp7 from "./Comp7.jsx";
import Comp8 from "./Comp8.jsx";
import Comp9 from "./comp9.jsx";
import Comp10 from "./comp10.jsx";
import Comp11 from "./comp11.jsx";
import Comp12 from "./comp12.jsx";
import Comp13 from "./Comp13.jsx";
import Comp14 from "./comp14.jsx";
import Comp15 from "./comp15.jsx";
import Comp17 from "./comp17.jsx";
import Comp22 from "./Comp23.jsx";
import Comp23 from "./Comp23.jsx";
import Comp24 from "./Comp24.jsx";
import Comp25 from "./Comp25.jsx";


import Comp26 from "./Comp26.jsx";
import Comp27 from "./Comp27.jsx";
import Comp28 from "./Comp28.jsx";
import Comp29 from "./Comp29.jsx";
import Comp30 from "./Comp30.jsx";


import { BrowserRouter, Routes, Route } from "react-router-dom";
import Comp18 from "./comp18.jsx";
import Home from "./comp16Home.jsx";
import About from "./comp16About.jsx";
import Contact from "./comp16Contact.jsx";
import Comp19 from "./Comp19.jsx";
import Blog from "./Blog.jsx"
import BlogPost from "./BlogPost.jsx"
import Comp21 from "./Comp21.jsx"
function App(){
  const myhobbies=["Swimming","Dancing","Gaming","Eating","Cooking","Walking","Reading",
    "Playing Football",
    "Listening to Music",
    "Coding",
    "Travelling"];
  return(
    <>
   {/* const text = prompt(Hi ! Enter the text,text);
   const textcolor= prompt(Hi ! Enter the textcolor,textcolor);
   const color = prompt(Hi ! Enter the color, color);
   const fontsize = prompt(Hi ! Enter the fontsize,fontsize); */}
    <Fulltime/>
              <hr />                          
    <h1>My Hobbies</h1>                           
    <ul>{myhobbies.map((hobby,index)=> (
      <Child key={index} name={hobby}/>
      ))}
   </ul> <hr />
      {/* <Comp3 color="red" text="log in" textcolor="black" fontsize="23px" width="40px"/><hr /> */}
      <Comp3 color="green" text="Back" textcolor="red" fontsize="50px" width="200px"/><hr />
      {/* <Comp3 color="yellow" text="forgot" textcolor="cyan" fontsize="23px" width="90px"/><hr /> */}
       < Comp4 name="IRADUKUNDA Salomon" age="22" email="santwarisalomon@gmail.com" bolo="0"/> <hr />
       < Comp4 name="NIYONKURU Nurdine Swidique" age="20" email="sudicker@gmail.com" bolo="1"/> <hr />
       <Comp5/>
       <hr />
        <Comp6/><hr />
        <Comp7/><hr />
        <Comp8/><hr />
        <Comp9/><hr />
        <Comp10/><hr />
        <Comp11/><hr />
        <Comp12/><hr />
         <Comp13/><hr />
         <Comp14/><hr />
         <Comp15/><hr />
         
          <BrowserRouter>
          <Comp18/>

                <Routes>
                  
                  <Route path="/" element={<Home />} />

                  <Route path="/about" element={<About />} />

                  <Route path="/contact" element={<Contact />} />
                   <Route path="*" element={<Comp19 />} />
                   <Route path="/blog" element={<Blog />}>

  <Route path=":id" element={<BlogPost />} />

</Route>
                </Routes>
                
          </BrowserRouter><hr />

          <Comp17/><hr />
          <Comp21/><hr />
          < Comp22/> <hr />
           < Comp23/> <hr />
            < Comp24/> <hr />
            < Comp25/> <hr />

            <Comp26/><hr />
          < Comp27/> <hr />
           < Comp28/> <hr />
            < Comp29/> <hr />
            < Comp30/> <hr />
    </>

  )
  
}
export default App
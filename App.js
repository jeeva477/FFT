// import React from 'react';//madontary//inline react

// function App() {
//   return (
//     <div>
//       <h1
//       style={{
//         color: "blueviolet",
//         backgroundColor: "orange",
//         textAlign:"center",
//         }}>This is my First React Application</h1>
//       <button style={{
//         color: 'blue',
//         backgroundColor: 'yellowgreen',
//         marginLeft: '750px',
//         borderRadius: '20px',
//         fontSize: '24px',
//         border: '2px solid black',
//         boxShadow:'2px 2px 5px',
//       }}>submit here</button>
//       <p style={{
//         textAlign: 'center',
//         color: 'red',
//         fontSize:'24px',

//   }}>Before considering how to structure a paragraph, it is helpful to understand the role that paragraphs play in a manuscript. In the broadest terms, a paragraph presents a complete thought. If a paragraph is written well, its main message can be understood without the need for preceding or following material. Paragraphs that are well designed can help a writer construct an argument in stages and can be thought of as signposts to guide a reader through the argument</p>

// </div>
// );
// };

// export default App;


// import React from 'react';
// //parent func()
// function App(props) {
//   return (
//     <div>
//     <h1>Hello,{props.name}</h1>
//       <h1>About me,{props.para}</h1>
      
//     </div>
//   );
// };
// // export default App();
// // child func()
// function Name() {
//   return (
//     <div>
//       <p>This is Props in React</p>
//       <App name="Jeevs"></App>/
//       <App para="hi this is jeeva"></App>
//     </div>
    
// );
  
// }
// export default Name;

//react using state
// import React, { useState } from "react";
// import'../src/counting.css'
// function App() {
//   const [count, setCount] = useState(0);
//   //Arrow function
//   const increment = () => {
//     setCount(count+1)
//   };
//     const decrese = () => {
//     setCount(count-1)
//     };
//       const clear = () => {
//     setCount( 0)
//   };
//   return ( 
//     <div className="d1">
//       <h1 className="heading">Counting Buffer</h1>
//       <p> Counting : {count}</p>
//       <button onClick={increment}className="b1">Increse</button>
//       <button onClick={decrese} className="b2">Decrese</button>
//       <button onClick={clear} className="b3"> clear</button>
//     </div>
//   );
  
// };

// export default App;

// simple interst calculator using react
import React, { useState } from "react";
import "../src/counting.css"
function Cal() {
  const [price, setPrice] = useState();
  const [time, setTime] = useState();
  const [rate, setRate] = useState();
  const [interst, setIntrest] = useState();
  //arrow function
  const simple_intrest = () => {
    const interst = (price * rate * time) / 100;
    setIntrest(interst);
  }
  return (
    <div>
      <h1>Simple Interst Calculator Using React!</h1>
      <label>Price amt : </label>
      <input
        type="nummber"
        placeholder="Principle Amt "
        value={price}
        onChange={(e) => setPrice(e.target.value)}
       
      /><br /><br /> 
      <label>Rate of int : </label>
      <input
        type="nummber"
        placeholder="Enter Rate"
        value={rate}
        onChange={(e) => setRate(e.target.value)}
      /><br /><br /> 

      <label>Time : </label>
      <input
        type="nummber"
        placeholder="Time Per"
        value={time}
        onChange={(e) => setTime(e.target.value)}
      /><br></br> 
      <button onClick={simple_intrest}>Simple Interst</button>
      <p> Simple Interst is :{interst}</p>

      
    </div>
  );
}

export default Cal;


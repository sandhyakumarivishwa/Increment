// import React, { useState } from "react";
// import TotoList from "./TotoList";
// import Header from "./header";
// import Butoon from "./Butoon";

// const App = () => {
//   const [count, setCount] = useState(0);
//   const [value, setValue] = useState("sandhya");
//   console.log(count);

//   return (
//     <div className="todo-container">
//       <h1>count = {count}</h1>

//       <h3>Value is {count % 2 === 0 ? "even " : "odd"}</h3>
//       {/* <button onClick={() =>  setValue("")}>Change Value</button> */}

//       <button onClick={() => setCount(count + 1)}>Change</button>
//       <button onClick={() => setCount(count - 1)}>Decrement</button>

//       <Header Title="Todoie App" />
//       <TotoList Title="Eat" />
//       <TotoList completed="true" Title="Play" />
//       <TotoList Title="Read" />
//       <Butoon />
//     </div>
//   );
// };

// export default App;

import React, { useEffect, useState } from "react";
import Mycomponent from "./Mycomponent";
import Timer from "./Timer";

const App = () => {
const [isVisible, setVisible] = useState(true);

  useEffect(() => {
    console.log("App comp is Mounting....");
  }, []);

  return <div className="App">
   {isVisible ? <Mycomponent/> : <></>}
    <button onClick={()=> setVisible(!isVisible)}>Toggle</button>


    <Timer/>
  </div>;
};

export default App;

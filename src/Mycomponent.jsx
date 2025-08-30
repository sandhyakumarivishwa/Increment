import React, { useEffect,useState } from "react";

const Mycomponent = () => {

    const [count , setCount] = useState(0);
    const [count2 , setCount2] = useState(10);

  useEffect(() => {
    console.log("my component is mounting...");

    return function () {
        console.log("Unmounting........");
    }
  }, []);

  useEffect(() => {
    console.log("my count is updating...", count);
    return function () {
        console.log("Returning count" , count);
    }
  }, [count,count2]);

  return (
  
  <div>
    <h2>count is {count }</h2>
    <h2>count is {count2 }</h2>
    <button onClick={()=> setCount (count +1)}>increment</button>
    <button onClick={()=> setCount2 (count2 +1)}>increment</button>
  </div>
  )
};

export default Mycomponent;

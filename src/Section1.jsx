import React, { useState } from "react";
import Section2 from "./Section2";
import { useDispatch, useSelector } from "react-redux";
import { decrement, increment, reset } from "./redux/counterSlice"; 

function Section1(){
    const data=useSelector((state)=>state.counter.count)
    const dispatch=useDispatch()
   return(
    <>
    <h1>{data}</h1>
    <button onClick={()=>dispatch(increment())}>Increment</button>
    <button onClick={()=>dispatch(decrement())}>Increment</button>
    <button onClick={()=>dispatch(reset())}>Increment</button>
    </>
   )
}
export default Section1;
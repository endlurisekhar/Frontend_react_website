import React, { useCallback, useState } from "react";
import Ucallback2 from "./Ucallback2";
import Ucallback3 from "./Ucallback3";
import Ucallback4 from "./Ucallback4";

function Ucallback1(){
    const[name,setName] = useState("reddy")
    const[count1,setCount1] = useState(0)
    const[count2,setCount2] = useState(0)

   
     const handlecount1=useCallback(()=>{
        setCount1(count1+1)
    },[count1])
     const handlecount2=useCallback(()=>{
        setCount2(count2+1)
    },[count2])

    return(
        <>
        <Ucallback2 name={name}/>
        <Ucallback3 count1={count1} handlecount1={handlecount1}/>
        <Ucallback4 count2={count2} handlecount2={handlecount2}/>
        </>
    )
}
export default Ucallback1;
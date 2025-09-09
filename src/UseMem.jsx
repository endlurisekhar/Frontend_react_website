import React, { useMemo, useState } from "react";


function UseMem(){
    const[count,setCount]=useState(0)
    const[count1,setCount1]=useState(0)
    const handlecount=useMemo(()=>{
        console.log("use memo")
        return count*count
    },[count])
    return(
        <>
        <h1>{handlecount}</h1>
        <h1>{count}</h1>
        <button onClick={()=>setCount(count+1)}>start</button>
        <h1>{count1}</h1>
        <button onClick={()=>setCount1(count1+1)}>start</button>
        </>
    )
}
export default UseMem;
import React from "react";

const Ucallback4=({count2,handlecount2})=>{
   console.log("from count2")
    return(
        <>
        <h1>{count2}</h1>
        <button onClick={handlecount2}>two</button>
        </>
    )
}
export default React.memo(Ucallback4);
import React from "react";

const Ucallback3=({count1,handlecount1})=>{

    console.log("from count1")
    return(
        <>
        <h1>{count1}</h1>
        <button onClick={handlecount1}>one</button>
        </>
    )
}
export default React.memo(Ucallback3);
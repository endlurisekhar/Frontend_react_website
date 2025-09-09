import React from "react";

const Ucallback2=({name,})=>{
    console.log("from name")
    return(
        <>
        <h1>{name}</h1>
        </>
    )
}
export default React.memo(Ucallback2);
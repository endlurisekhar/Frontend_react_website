import React, { useContext } from "react";
import Section3 from "./Section3";
import { personContext } from "./UseCon";

const Section2=()=>{
    const person=useContext(personContext);
    return(
        <>
       <h1>{person.name}</h1>
       <p>{person.age}</p>
       </>

    )
}
export default Section2;
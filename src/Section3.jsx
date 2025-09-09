import React, { useContext } from "react";

import { personContext1 } from "./CreateCon";

const Section3=()=> {
    const user =useContext(personContext1);
    return (
        <>
        <h1>{user.name}</h1>
        <p>{user.age}</p>
        </>
    );
}
export default Section3;
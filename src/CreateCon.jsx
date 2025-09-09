import React, {  createContext } from "react";

export const personContext1=createContext();
const user={name:"reddy",age:23}
export const PersonProvider=({children})=>{
    return <personContext1.Provider value={user}>{children}</personContext1.Provider>
}
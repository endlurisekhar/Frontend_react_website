import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";


function Child(){
    let {id}=useParams();
    let navigate=useNavigate();
 const[user,setUser]=useState([]);
    useEffect(()=>{
        const handle=async()=>{
            let res=await fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
            let data=await res.json()
            setUser(data)
            console.log(data)
        }
        handle()
    },[])
    function handle() {
        navigate('/Practice');
    }

    return(
        <>
        <h1>{user.name}</h1>
        <h1>{user.username}</h1>
        <button onClick={handle}>Start</button>
        </>
    )
}
export default Child ;
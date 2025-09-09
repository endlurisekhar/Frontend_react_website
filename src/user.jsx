import React, { useEffect, useState } from "react";

function User(){
    const [user,setuser]=useState([]);
    useEffect(()=>{
        const handledata=async()=>{
            let res=await fetch("http://localhost:3000/buses")
            let data=await res.json()
            setuser(data)
            console.log(data)
        }
        handledata()
    },[])
    return(
        <div className="row">
        {user.map((users)=>{
            return(
                <div className="card col-md-3 m-1 p-3">
                    <img src={users.image} width={100} height={100}/>
                    <h1>{users.operator}</h1>
                    <p>{users.busType}</p>
                </div>
            )
        })}
        
        </div>
    )
}
export default User;
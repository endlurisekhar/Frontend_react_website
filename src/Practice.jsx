import React, { useEffect, useState } from "react";
import Child from "./Child";
import { Link, Outlet } from "react-router-dom";


function Practice() {
    const [user, setUser] = useState([])
    useEffect(() => {
        const handle = async () => {
            let res = await fetch("https://jsonplaceholder.typicode.com/users")
            let data = await res.json()
            setUser(data)
            console.log(data)
        }
        handle()
    }, [])

    return (
        <div className="row">

            {user.map((users,index) => {
                return (
                    <div className="card  col-md-3 p-3 "key={index}>
                        <Link to={`/Practice/${users.id}`}>
                        <h1>{users.name}</h1>
                        <p>{users.username}</p>
                        </Link>

                    </div>
                )

            })}


        </div>
        

    )
}
export default Practice;
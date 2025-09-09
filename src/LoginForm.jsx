import React, { useState } from "react";

function LoginForm() {
    const [user, setUser] = useState({ name: "", email: "", password: "" });
    
    const [error, setError] = useState({});
    
    const handleform = (e) => {
        setUser({ ...user, [e.target.name]: e.target.value })
        setError({ ...error, [e.target.name]: "" })
    }
    const validateError = () => {
        let textError = {};
        if (!user.name.trim()) {
            textError.name = "please enter name"
        }
        if (!user.email.trim()) {
            textError.email = "please enter email"
        }
        if (!user.password.trim()) {
            textError.password = "please enter password"
        }
        setError(textError);
        return Object.keys(textError).length === 0;
    }
    const handlesubmit = async(e) => {
        e.preventDefault()
        console.log(user)
        if(validateError()){
           try{
             let res=await fetch("http://localhost:3000/buses",{
                method:"post",
                headers:{
                    "Content-type":"application/json"
                },
                body:JSON.stringify(user)
            })
            if(res.ok){
                console.log(res)
            }

           }catch(err){
                console.log(err)
           }
        }
    }
    return (
        <form onSubmit={handlesubmit} className="card p-3">
            <div className="form-group mb-2">
                <label htmlFor="name">Name</label>
                <input
                    type="text"
                    className="form-control"
                    id="name"
                    name="name"
                    value={user.name}
                    onChange={handleform}
                />
                {error.name && <p style={{ color: "red" }}>{error.name}</p>}
            </div>
            <div className="form-group mb-2">
                <label htmlFor="email">Email</label>
                <input
                    type="email"
                    className="form-control"
                    id="email"
                    name="email"
                    value={user.email}
                    onChange={handleform}
                />
                {error.email && <p style={{ color: "red" }}>{error.email}</p>}
            </div>
            <div className="form-group mb-2">
                <label htmlFor="password">Password</label>
                <input
                    type="password"
                    className="form-control"
                    id="password"
                    name="password"
                    value={user.password}
                    onChange={handleform}
                />
                {error.password && <p style={{ color: "red" }}>{error.password}</p>}
            </div>
            <input type="submit" value="submit" />
        </form>

    )
}
export default LoginForm;
import React, { useState } from "react";


function ErrorForm() {

    const [user, setUser] = useState({ name: "", email: "", password: "" });
    const [error, setError] = useState({});
    const handlechange = (e) => {
        setUser({ ...user, [e.target.name]: e.target.value })
        setError({ ...error, [e.target.name]: "" })
    }
    const validate = () => {
        let errorText = {};
        if (!user.name.trim()) {
            errorText.name = "please enter name"
        }
        if (!user.email.trim()) {
            errorText.email = "please enter email"
        }
        if (!user.password.trim()) {
            errorText.password = "please enter password"
        }
        setError(errorText);
        

    }
    const handlesubmit = (e) => {
         e.preventDefault();
        validate();
        console.log(user);
       
    }
    return (
        <div className="d-flex justify-content-center align-items-center vh-100">
            <form className="card mt-3 p-3" onSubmit={handlesubmit}>
                <div className="form-group mb-3">
                    <label htmlFor="name">Name:</label>
                    <input
                        type="text"
                        className="form-control"
                        id="name"
                        name="name"
                        value={user.name}
                        onChange={handlechange}
                    />
                    {error.name && <p style={{color:"red"}}>{error.name}</p>}
                </div>
                <div className="form-group mb-3">
                    <label htmlFor="email">Email:</label>
                    <input
                        type="email"
                        className="form-control"
                        id="email"
                        name="email"
                        value={user.email}
                        onChange={handlechange}
                    />
                    {error.email && <p style={{color:"red"}}>{error.email}</p>}
                </div>
                <div className="form-group mb-3">
                    <label htmlFor="password">Password:</label>
                    <input
                        type="password"
                        className="form-control"
                        id="password"
                        name="password"
                        value={user.password}
                        onChange={handlechange}
                    />
                    {error.password && <p style={{color:"red"}}>{error.password}</p>}
                </div>
                <input type="submit" className="btn btn-primary" value="submit" />

            </form>

        </div>
    )
}
export default ErrorForm;
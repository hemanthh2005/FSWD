import React, { useState } from "react";

import "./index.css";


// Login component
function Login() {

    const [username, setUsername] = useState("");

    const [password, setPassword] = useState("");


// Handle login validation
    const handleLogin = () => {

        if (username === "admin" && password === "123") {

            alert("Login successful");

        }

        else {

            alert("Invalid credentials");

        }

    };


    return (

        <div className="container">

            <h2>Login Form</h2>

            <input
                type="text"
                placeholder="Username"
                onChange={(e) => setUsername(e.target.value)}
            />

            <br /><br />

            <input
                type="password"
                placeholder="Password"
                onChange={(e) => setPassword(e.target.value)}
            />

            <br /><br />

            <button onClick={handleLogin}>

                Login

            </button>

        </div>

    );

}

export default Login;
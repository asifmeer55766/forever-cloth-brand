import React, { useState } from 'react'
import './signup.scss'
import { NavLink } from 'react-router-dom'
import { toast } from 'react-toastify';

const Signup = () => {




    const [input, setInput] = useState({
        username: '',
        email: '',
        password: ''
    });
    const handleInput = (e) => {
        setInput({ ...input, [e.target.name]: e.target.value })
    }

    const handleForm = (e) => {
        e.preventDefault();

        if (!input.username || !input.email || !input.password) {
            toast.error("All fields are required!");
            return;
        }

        const fetchData = async () => {
            try {
                const API = 'http://localhost:5000/api/auth/register';
                console.log("api", API);

                const response = await fetch(API, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(input)
                });

                const data = await response.json();
                console.log("data", data);


                if (response.ok) {
                    toast.success(data.message || "Registration successful!");
                    console.log("Registered:", data);
                    // Optionally reset form:
                    setInput({ username: '', email: '', password: '' });
                } else {
                    toast.error(data.message || "Registration failed");
                }

            } catch (error) {
                console.log("Error while fetching data:", error);
                toast.error("Something went wrong. Please try again.");
            }
        };

        fetchData(); // ✅ Don't forget to call the function
    };

    return (
        <>
            <div className="signup-container">
                <h1>sign up</h1>
                <form action="" onSubmit={handleForm}>

                    <input type="text" placeholder='Name *' name="username" value={input.username} onChange={handleInput} />
                    <input type="email" placeholder='Email *' name="email" value={input.email} onChange={handleInput} />
                    <input type="password" placeholder='Password *' name="password" value={input.password} onChange={handleInput} />
                    <div className="forget-password">
                        <NavLink>Already have an account</NavLink>
                        <NavLink to={'/login'}>login here </NavLink>
                    </div>
                    <button type='submit'>sign up </button>
                </form>
            </div>
        </>
    )
}

export default Signup
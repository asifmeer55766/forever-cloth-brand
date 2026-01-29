import { useState } from 'react';
import { toast } from 'react-toastify'; // assuming you are using toast notifications
import './login.scss'
import { NavLink } from 'react-router-dom'
import { Helmet } from 'react-helmet'
import { useNavigate } from 'react-router-dom';
const Login = () => {

    const navigate = useNavigate();

    const [input, setInput] = useState({
        email: '',
        password: ''
    });

    const handleInput = (e) => {
        setInput({ ...input, [e.target.name]: e.target.value });
    };

    const handleForm = async (e) => {
        e.preventDefault();

        // Validate inputs
        if (!input.email || !input.password) {
            toast.error("All fields are required!");
            return;
        }

        // Make the API call for login
        try {
            const response = await fetch('http://localhost:5000/api/auth/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    email: input.email,
                    password: input.password,
                }),
            });

            const data = await response.json();

            if (response.ok) {
                // If login is successful, save the token (if any) and redirect user
                localStorage.setItem('token', data.token); // assuming you store JWT in localStorage
                localStorage.setItem('role', data.role); // Add this

                toast.success("Login successful, Welcome back");
                setInput({
                    email: "",
                    password: ""
                })
                navigate('/');
                window.location.reload();
                // Redirect user to dashboard or home
            } else {
                toast.error(data.message || 'Login failed!');
            }
        } catch (error) {
            console.log(error);
            toast.error("An error occurred while logging in. Please try again.");
        }
    };



    const handleLogout = () => {
        localStorage.removeItem('token');
        toast.success("Logged out successfully!");
        navigate('/login'); // redirect to login page
    };



    return (
        <>
            <Helmet>
                <title>login to your account</title>
            </Helmet>
            <div className="signup-container">
                <h1>login</h1>
                <form action="" onSubmit={handleForm}>

                    <input type="email" placeholder='Email *' name='email' value={input.email} onChange={handleInput} />
                    <input type="password" placeholder='Password *' name='password' value={input.password} onChange={handleInput} />
                    <div className="forget-password">
                        <NavLink>Do not have an account</NavLink>
                        <NavLink to={'/signup'}>register here  </NavLink>
                    </div>
                    <button type='submit'>login</button>
                </form>
            </div>
        </>
    )
}

export default Login
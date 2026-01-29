import React, { useEffect, useState } from 'react';
import "./Headicons.scss";
import { Link, useNavigate } from 'react-router-dom';
import { SlHandbag, SlUser, SlLogout } from "react-icons/sl";
import Search from './search/Search';
import { toast } from 'react-toastify';
const HeadIcons = () => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const token = localStorage.getItem("token");
        setIsAuthenticated(!!token);
    }, []);

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("role");
        setIsAuthenticated(false);
        toast.success("Loggout Success 🙏");
        navigate('/login'); // redirect to login page
    };

    return (
        <div className="icons-container">
            <Search />
            {
                isAuthenticated ? (
                    <span className="logout-btn" onClick={handleLogout} style={{ cursor: 'pointer' }}>
                        <SlLogout />
                    </span>
                ) : (
                    <span>
                        <Link to={'/login'}><SlUser /></Link>
                    </span>
                )
            }
            <span><Link to={'/cart'}><SlHandbag /></Link></span>
        </div>
    );
};

export default HeadIcons;

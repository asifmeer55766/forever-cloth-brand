import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import "./header.scss";
import { NavLink } from 'react-router-dom';
import logo from "../../assets/frontend_assets/logo.png";
import HeadIcons from '../headicons/HeadIcons';
import { SlMenu } from "react-icons/sl";


const Header = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll);

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);




    const [isAdmin, setIsAdmin] = useState(false);
    const [token, setToken] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const role = localStorage.getItem("role");
        setIsAdmin(role === "admin");
    }, []);

    useEffect(() => {
        setToken(localStorage.getItem("token"));
    }, []);

    return (
        <>
            <header className={scrolled ? 'scrolled' : ''}>
                <div className="logo">
                    <img src={logo} alt="website logo" />
                </div>



                {/* Desktop Nav */}
                <nav className={`nav-links ${menuOpen ? "active" : ""}`}>
                    <ul onClick={() => setMenuOpen(false)}>
                        <NavLink to={'/'}>home</NavLink>
                        <NavLink to={'/about'}>about</NavLink>
                        {token && <NavLink to={'/collections'}>collection</NavLink>}
                        <NavLink to={'/contact'}>contact</NavLink>
                        {isAdmin && <NavLink to={'/admin'}>admin panel</NavLink>}
                    </ul>
                </nav>

                <div className="icons">
                    <HeadIcons />
                </div>


                {/* Hamburger bar for mobile */}
                <div className="mobile-bar" onClick={() => setMenuOpen(!menuOpen)}>
                    <SlMenu />
                </div>


            </header>
        </>
    );
};

export default Header;

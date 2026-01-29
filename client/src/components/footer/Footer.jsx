import React from 'react'
import "./Footer.scss"
import logo from "../../assets/frontend_assets/logo.png"
import { NavLink } from 'react-router-dom'

const Footer = () => {
    return (
        <>
            <footer>
                <div className="footer-sections">
                    <img src={logo} alt="" />
                    <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Consequuntur numquam commodi itaque enim dignissimos expedita facilis provident eos est animi
                        ratione dolorum nulla molestias velit, deleniti corrupti aspernatur nesciunt. Ea.</p>
                </div>
                <div className="footer-sections">
                    <h3>company</h3>
                    <NavLink>home</NavLink>
                    <NavLink>about</NavLink>
                    <NavLink>priavcy policy </NavLink>
                    <NavLink>services </NavLink>
                    <NavLink>terms & conditions </NavLink>


                </div>
                <div className="footer-sections">
                    <h3>get in touch </h3>
                    <p>0349 80000000</p>
                    <p>contact@info.com</p>
                    <p>instagram</p>

                </div>
            </footer>
            <div className="copyright">
                <p>copyright 2025 asif hussain , all right reserved</p>
            </div>
        </>
    )
}

export default Footer
import React from 'react'
import './about.scss'
import { Helmet } from 'react-helmet';

import aboutImage from "../../assets/frontend_assets/about_img.png";
import Subscribtion from '../../components/subscribtion/Subscribtion';


const About = () => {
    return (
        <>
            <Helmet>
                <title>about us </title>
            </Helmet>
            <h1>about us</h1>
            <div className="about-container">
                <div className="left-about-img">
                    <img src={aboutImage} alt="" />
                </div>
                <div className="right-about-content">
                    <p>Forever was born out of a passion for innovation and a desire to revolutionize the way people shop online. Our journey began with a simple idea: to provide a platform where customers can easily discover,
                        explore, and purchase a wide range of products from the comfort of their homes.
                        Since our inception, we've worked tirelessly to curate a diverse selection of high-quality products that cater to every taste and preference. From fashion and beauty to electronics and home essentials, we offer an extensive collection sourced from trusted brands and suppliers.</p>
                    <h5>our mission </h5>
                    <p>Our mission at Forever is to empower customers with choice, convenience, and confidence. We're dedicated to providing a seamless shopping experience
                        that exceeds expectations, from browsing and ordering to delivery and beyond.</p>
                </div>
            </div>

            <h1>why choose us </h1>
            <div className="why-choose-us">
                <div className="choose-container">
                    <div className="contents">
                        <h5>Quality Assurance:</h5>
                        <p>We meticulously select and vet each product to ensure it meets our stringent quality standards.</p>
                    </div>
                    <div className="contents">
                        <h5>Convenience:</h5>
                        <p>With our user-friendly interface and hassle-free ordering process, shopping has never been easier.</p>
                    </div>
                    <div className="contents">
                        <h5>Exceptional Customer Service:</h5>
                        <p>Our team of dedicated professionals is here to assist you the way, ensuring your satisfaction is our top priority.</p>
                    </div>
                </div>
            </div>
            <Subscribtion />
        </>
    )
}


export default About
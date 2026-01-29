import React from 'react';
import './contactus.scss';
import contactImage from '../../assets/frontend_assets/contact_img.png'; // replace path as needed
import Subscribtion from '../../components/subscribtion/Subscribtion';
import { Helmet } from 'react-helmet';

const ContactUs = () => {
    return (
        <>
            <Helmet>
                <title>contact us </title>
            </Helmet>
            <div className="contact-us-section">
                <h2 className="contact-heading">Contact <span>Us</span></h2>
                <div className="contact-container">
                    <div className="contact-image">
                        <img src={contactImage} alt="Office desk" />
                    </div>
                    <div className="contact-info">
                        <h3>Our Store</h3>
                        <p>54709 Willms Station</p>
                        <p>Suite 350, Washington, USA</p>
                        <p>Tel: (415) 555–0132</p>
                        <p>Email: admin@forever.com</p>

                        <h3>Careers at Forever</h3>
                        <p>Learn more about our teams and job openings.</p>

                        <button className="explore-btn">Explore Jobs</button>
                    </div>
                </div>
            </div>
            <Subscribtion />

        </>
    );
};

export default ContactUs;

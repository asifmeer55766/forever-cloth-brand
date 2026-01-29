import React from 'react';
import './subscribe.scss';

const Subscribtion = () => {
    return (
        <div className="subscribe-section">
            <h2>Subscribe now &amp; get 20% off</h2>
            <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
            <form className="subscribe-form">
                <input type="email" placeholder="Enter your email" required />
                <button type="submit">SUBSCRIBE</button>
            </form>
        </div>
    );
};

export default Subscribtion;

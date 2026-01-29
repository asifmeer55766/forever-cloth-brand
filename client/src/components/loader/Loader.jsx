// src/components/Loader.jsx
import React from 'react';
import './Loader.scss';

const Loader = () => {
    return (
        <div className="loader-wrapper">
            <div className="spinner"></div>
            <p>Loading products...</p>
        </div>
    );
};

export default Loader;

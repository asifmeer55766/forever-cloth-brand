import React, { useEffect, useState } from 'react';

const Adminprofile = ({ section }) => {

    return (
        <>
            {section === "admin_profile" && (
                <div className="admin-profile">
                    <h1>Admin Profile</h1>

                    <div className="profile-details">
                        <p><strong>Name:</strong> Asif</p>
                        <p><strong>Email:</strong> asif@gmail.com</p>
                        <p><strong>Role:</strong> Admin</p>
                    </div>

                </div>
            )}
        </>
    );
};

export default Adminprofile;

import React, { useState } from 'react';
import Sidebar from './sidebar/Sidebar';
import { FaBars } from 'react-icons/fa';
import { SlMenu } from "react-icons/sl";
import DashboardContent from './dashboardContent/DashboardContent';
import './AdminLayout.scss';
import Addnewproduct from './addnewproduct/Addnewproduct';
import Adminprofile from './adminprofile/Adminprofile';

const AdminLayout = () => {
    const [isOpen, setIsOpen] = useState(true);
    const [section, setSection] = useState('dashboard');

    const toggleSidebar = () => setIsOpen(!isOpen);

    return (
        <div className="admin-layout">
            <SlMenu className="global-toggle" onClick={toggleSidebar} />
            {/* <FaBars className="global-toggle" onClick={toggleSidebar} /> */}
            <Sidebar isOpen={isOpen} toggleSidebar={toggleSidebar} onNavClick={setSection} />
            <div className={`main-content ${isOpen ? 'expanded' : 'collapsed'}`}>
                <DashboardContent section={section} />
                <Addnewproduct section={section} />
                <Adminprofile section={section} />
            </div>
        </div>
    );
};

export default AdminLayout;

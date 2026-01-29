import React from 'react';
import { FaBars, FaTable, FaWpforms, FaUser, FaChartBar } from 'react-icons/fa';
import './Sidebar.scss';

const Sidebar = ({ isOpen, toggleSidebar, onNavClick }) => {
    const navItems = [
        { icon: <FaUser />, label: 'Admin Profile', key: 'admin_profile' },
        { icon: <FaChartBar />, label: 'Dashboard', key: 'dashboard' },
        { icon: <FaWpforms />, label: 'Add New Product', key: 'addnewproduct' },
        { icon: <FaTable />, label: 'Tables', key: 'tables' },
    ];

    return (
        <div className={`sidebar ${isOpen ? 'open' : 'collapsed'}`}>
            <div className="top-section">
            </div>
            <ul className="nav-links">
                {navItems.map(item => (
                    <li key={item.key} onClick={() => onNavClick(item.key)} title={item.label}>
                        {item.icon}
                        {isOpen && <span className="label">{item.label}</span>}
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default Sidebar;

import React from 'react';
import './Dashboard.scss';

const DashboardContent = ({ section }) => {
    return (
        <div className="dashboard-content">
            {section === 'dashboard' && (
                <>
                    <div className="card-row">
                        <div className="card">
                            <div className="data">
                                Total Revenue<br />
                                <strong>$92,854</strong>
                            </div>
                            <div className="circle cir1"></div>
                        </div>
                        <div className="card">
                            <div className="data">
                                Total Customers<br />
                                <strong>48,789</strong>
                            </div>
                            <div className="circle cir2"></div>
                        </div>
                        <div className="card">
                            <div className="data">
                                Total Orders<br />
                                <strong>88,234</strong>
                            </div>
                            <div className="circle cir3"></div>
                        </div>
                        <div className="card">
                            <div className="data">
                                Active Orders<br />
                                <strong>48</strong>
                            </div>
                            <div className="circle cir4"></div>
                        </div>
                        <div className="card">
                            <div className="data">
                                Total Dispatched Orders<br />
                                <strong>88,220</strong>
                            </div>
                            <div className="circle cir5"></div>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
};

export default DashboardContent;

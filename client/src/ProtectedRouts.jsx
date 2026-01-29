import { Navigate, Outlet } from 'react-router-dom';

// Helper to check if user is authenticated
const isAuthenticated = () => {
    const token = localStorage.getItem('token');
    return !!token;
};

// Helper to get role (assuming role is stored locally after login)
const getRole = () => {
    return localStorage.getItem('role'); // Store it after login
};

// Route for normal users
export const PrivateRoute = () => {
    return isAuthenticated() ? <Outlet /> : <Navigate to="/login" />;
};

// Route for admins only
export const AdminRoute = () => {
    return isAuthenticated() && getRole() === 'admin' ? <Outlet /> : <Navigate to="/login" />;
};

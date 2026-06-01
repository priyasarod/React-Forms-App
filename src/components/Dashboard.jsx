// Dashboard.jsx
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';

const Dashboard = () => {
    const navigate = useNavigate();
    const [userName, setUserName] = useState('');
    
    useEffect(() => {
        // Get user email from localStorage and extract name
        const userEmail = localStorage.getItem('userEmail');
        if (userEmail) {
            const name = userEmail.split('@')[0];
            setUserName(name);
        } else {
            // Default name if not found
            setUserName('Customer');
        }

        // Update time every minute
        const timer = setInterval(() => {
            setCurrentTime(new Date());
        }, 60000);

        return () => clearInterval(timer);
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('userEmail');
        navigate('/login');
    };

    const formatDate = (date) => {
        return date.toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    const formatTime = (date) => {
        return date.toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    return (
        <>
            {/* Navbar */}
            <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm">
                <div className="container">
                    {/* Logo/Brand */}
                    <a className="navbar-brand d-flex align-items-center" href="#" onClick={(e) => e.preventDefault()}>
                        <svg className="me-2" width="30" height="30" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M3 12H21M12 3V21M4 4L20 20M20 4L4 20" stroke="white" strokeWidth="2" strokeLinecap="round" />
                            <circle cx="12" cy="12" r="9" stroke="white" strokeWidth="2" />
                        </svg>
                        <span className="fw-bold fs-4">SBI</span>
                    </a>

                    {/* Mobile Toggle Button */}
                    <button
                        className="navbar-toggler"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#navbarNav"
                    >
                        <span className="navbar-toggler-icon"></span>
                    </button>

                    {/* Navbar Links */}
                    <div className="collapse navbar-collapse" id="navbarNav">
                        <ul className="navbar-nav mx-auto">
                            <li className="nav-item">
                                <a className="nav-link active" href="#" onClick={(e) => e.preventDefault()}>
                                    <svg className="me-1" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M3 9L12 2L21 9V20C21 20.5304 20.7893 21.0391 20.4142 21.4142C20.0391 21.7893 19.5304 22 19 22H5C4.46957 22 3.96086 21.7893 3.58579 21.4142C3.21071 21.0391 3 20.5304 3 20V9Z" />
                                        <path d="M9 22V12H15V22" />
                                    </svg>
                                    Dashboard
                                </a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link" href="#" onClick={(e) => e.preventDefault()}>
                                    <svg className="me-1" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <rect x="2" y="6" width="20" height="16" rx="2" />
                                        <path d="M22 10H2" />
                                        <path d="M6 14H8" />
                                        <path d="M14 14H18" />
                                    </svg>
                                    Accounts
                                </a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link" href="#" onClick={(e) => e.preventDefault()}>
                                    <svg className="me-1" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M3 10H21M6 19H7M17 19H18M9 19H15M4 19H5M4 14H5M7 14H8M10 14H14M17 14H18M20 14H21M4 5H20C20.5523 5 21 5.44772 21 6V18C21 18.5523 20.5523 19 20 19H4C3.44772 19 3 18.5523 3 18V6C3 5.44772 3.44772 5 4 5Z" />
                                    </svg>
                                    Transactions
                                </a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link" href="#" onClick={(e) => e.preventDefault()}>
                                    <svg className="me-1" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
                                        <circle cx="12" cy="9" r="2.5" />
                                    </svg>
                                    Branches
                                </a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link" href="#" onClick={(e) => e.preventDefault()}>
                                    <svg className="me-1" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                                        <circle cx="12" cy="7" r="4" />
                                    </svg>
                                    Profile
                                </a>
                            </li>
                        </ul>

                        {/* User Info & Logout */}
                        <div className="d-flex align-items-center gap-3">
                            <div className="text-white text-end">
                                <small className="d-block text-light">Welcome back,</small>
                                <strong className="d-block">{userName}</strong>
                            </div>
                            <button
                                onClick={handleLogout}
                                className="btn btn-outline-light btn-sm"
                            >
                                <svg className="me-1" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                                    <polyline points="16 17 21 12 16 7" />
                                    <line x1="21" y1="12" x2="9" y2="12" />
                                </svg>
                                Logout
                            </button>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Dashboard Content */}
            <div className="bg-light min-vh-100 py-4">
                <div className="container">
                    {/* Welcome Banner */}
                    <div className="bg-primary bg-gradient text-white rounded-4 p-5 mb-4 shadow-sm">
                        <div className="row align-items-center">
                            <div className="col-md-8">
                                <h1 className="display-4 fw-bold mb-3">
                                    Welcome, {userName}! 👋
                                </h1>
                            </div>
                        </div>
                    </div>
                </div>
            </div>



        </>
    );
};

export default Dashboard;
import React, { useState, useEffect } from "react";
import './home.css';

export default function Home() {
    const [user, setUser] = useState({
        firstname: '',
        lastname: '',
        email: ''
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            const userData = JSON.parse(storedUser);
            setUser(userData);
            setLoading(false);
        } else {
            setLoading(false);
        }
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('user');
        window.location.reload();
    };

    if (loading) {
        return (
            <div className="home-container loading">
                <div className="spinner"></div>
                <h2>Loading...</h2>
            </div>
        );
    }

    if (!user.email) {
        return (
            <div className="home-container">
                <h2>Please log in first</h2>
            </div>
        );
    }

    return (
        <div className="home-container">
            {/* Header */}
            <header className="home-header">
                <div className="header-content">
                    <h1>Dashboard</h1>
                    <button className="logout-btn" onClick={handleLogout}>
                        Logout
                    </button>
                </div>
            </header>

            {/* Main Content */}
            <main className="home-main">
                {/* Welcome Section */}
                <section className="welcome-section">
                    <div className="welcome-card">
                        <div className="avatar">
                            {user.firstname.charAt(0).toUpperCase()}{user.lastname.charAt(0).toUpperCase()}
                        </div>
                        <h1>Welcome back, <span className="name-highlight">{user.firstname} {user.lastname}</span>!</h1>
                        <p className="subtitle">Good to see you again</p>
                    </div>
                </section>

                {/* Profile Information */}
                <section className="profile-section">
                    <h2>Profile Information</h2>
                    <div className="profile-grid">
                        <div className="profile-card">
                            <div className="card-icon">👤</div>
                            <h3>Full Name</h3>
                            <p>{user.firstname} {user.lastname}</p>
                        </div>
                        <div className="profile-card">
                            <div className="card-icon">✉️</div>
                            <h3>Email Address</h3>
                            <p>{user.email}</p>
                        </div>
                        <div className="profile-card">
                            <div className="card-icon">🔐</div>
                            <h3>Account Status</h3>
                            <p style={{color: '#27ae60'}}>Active</p>
                        </div>
                        <div className="profile-card">
                            <div className="card-icon">📅</div>
                            <h3>Member Since</h3>
                            <p>{new Date().toLocaleDateString()}</p>
                        </div>
                    </div>
                </section>

                {/* Quick Actions */}
                <section className="actions-section">
                    <h2>Quick Actions</h2>
                    <div className="actions-grid">
                        <div className="action-card">
                            <h3>Edit Profile</h3>
                            <p>Update your personal information</p>
                            <button className="action-btn">Edit</button>
                        </div>
                        <div className="action-card">
                            <h3>Change Password</h3>
                            <p>Update your password for security</p>
                            <button className="action-btn">Change</button>
                        </div>
                        <div className="action-card">
                            <h3>Settings</h3>
                            <p>Manage your account settings</p>
                            <button className="action-btn">Settings</button>
                        </div>
                    </div>
                </section>
            </main>

            {/* Footer */}
            <footer className="home-footer">
                <p>&copy; 2026 Sign Up & Login System. All rights reserved.</p>
            </footer>
        </div>
    );
}
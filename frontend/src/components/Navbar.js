import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <div style={{
            background: '#1a1a1a',
            borderBottom: '1px solid #333',
            padding: '16px 24px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            boxShadow: '0 2px 10px rgba(0,0,0,0.5)'
        }}>
            <div style={{
                fontSize: '18px',
                fontWeight: '700',
                color: '#fff',
                letterSpacing: '0.5px'
            }}>
                Location Tracker
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                <span style={{
                    color: '#999',
                    fontSize: '14px'
                }}>
                    Welcome, <strong style={{ color: '#fff' }}>{user?.username}</strong>
                </span>
                <button
                    onClick={handleLogout}
                    style={{
                        background: '#fff',
                        color: '#000',
                        border: 'none',
                        padding: '8px 20px',
                        fontWeight: '600',
                        fontSize: '14px',
                        borderRadius: '4px',
                        cursor: 'pointer'
                    }}
                >
                    Logout
                </button>
            </div>
        </div>
    );
};

export default Navbar;

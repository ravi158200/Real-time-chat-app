import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { Sun, Moon, LogOut, MessageSquareText } from 'lucide-react';

const Navbar = () => {
    const { theme, toggleTheme } = useTheme();
    const { user, logout } = useAuth();

    return (
        <nav className="glass-card" style={{ margin: '15px', padding: '12px 25px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '70px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))', padding: '8px', borderRadius: '12px', color: 'white' }}>
                    <MessageSquareText size={24} />
                </div>
                <h1 style={{ fontSize: '1.4rem', fontWeight: '800', letterSpacing: '-0.5px' }}>
                    Real Chat
                </h1>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                <button onClick={toggleTheme} className="btn" style={{ background: 'var(--bg-secondary)', color: 'var(--text-primary)', width: '45px', height: '45px', padding: 0 }}>
                    {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
                </button>
                
                {user ? (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                        <div style={{ textAlign: 'right', display: 'none', md: 'flex' }}>
                            <div>
                                <p style={{ fontWeight: '600', fontSize: '0.9rem' }}>{user.name}</p>
                                <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Online</p>
                            </div>
                        </div>
                        <img src={user.avatar} style={{ width: '40px', height: '40px', borderRadius: '50%', border: '2px solid var(--accent-primary)' }} alt="avatar" />
                        <button onClick={logout} className="btn" style={{ color: 'var(--text-secondary)', padding: '5px' }}>
                            <LogOut size={20} />
                        </button>
                    </div>
                ) : (
                    <div style={{ display: 'flex', gap: '10px' }}>
                        <a href="/login" style={{ textDecoration: 'none' }}>
                            <button className="btn" style={{ background: 'var(--bg-secondary)', color: 'var(--text-primary)', fontSize: '0.9rem' }}>Login</button>
                        </a>
                        <a href="/register" style={{ textDecoration: 'none' }}>
                            <button className="btn btn-primary" style={{ fontSize: '0.9rem' }}>Signup</button>
                        </a>
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;

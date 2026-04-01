import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { UserPlus } from 'lucide-react';

const Register = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [avatar, setAvatar] = useState(null);
    const [preview, setPreview] = useState(null);
    const { register } = useAuth();
    const navigate = useNavigate();

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        setAvatar(file);
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => setPreview(reader.result);
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const formData = new FormData();
            formData.append('name', name);
            formData.append('email', email);
            formData.append('password', password);
            if (avatar) formData.append('avatar', avatar);

            await register(formData);
            navigate('/');
        } catch (error) {
            alert(error);
        }
    };

    return (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '80vh' }}>
            <div className="glass-card fade-in" style={{ width: '100%', maxWidth: '420px', padding: '45px' }}>
                <div style={{ textAlign: 'center', marginBottom: '35px' }}>
                    <div style={{ position: 'relative', width: '80px', height: '80px', margin: '0 auto 20px' }}>
                        {preview ? (
                            <img src={preview} style={{ width: '100%', height: '100%', borderRadius: '25px', objectFit: 'cover' }} />
                        ) : (
                            <div style={{ background: 'var(--bg-secondary)', width: '80px', height: '80px', borderRadius: '25px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-primary)' }}>
                                <UserPlus size={32} />
                            </div>
                        )}
                        <label style={{ position: 'absolute', bottom: '-5px', right: '-5px', background: 'var(--accent-primary)', color: 'white', padding: '5px', borderRadius: '10px', cursor: 'pointer' }}>
                            <UserPlus size={14} />
                            <input type="file" style={{ display: 'none' }} onChange={handleFileChange} accept="image/*" />
                        </label>
                    </div>
                    <h2 style={{ fontSize: '2rem', fontWeight: '800' }}>Create Account</h2>
                    <p style={{ color: 'var(--text-secondary)' }}>Join our global community today.</p>
                </div>
                
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    <div>
                        <label style={{ fontSize: '0.85rem', fontWeight: '600', marginBottom: '8px', display: 'block' }}>Full Name</label>
                        <input type="text" className="input-field" value={name} onChange={(e) => setName(e.target.value)} required placeholder="John Doe" />
                    </div>
                    <div>
                        <label style={{ fontSize: '0.85rem', fontWeight: '600', marginBottom: '8px', display: 'block' }}>Email Address</label>
                        <input type="email" className="input-field" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="you@example.com" />
                    </div>
                    <div>
                        <label style={{ fontSize: '0.85rem', fontWeight: '600', marginBottom: '8px', display: 'block' }}>Password</label>
                        <input type="password" className="input-field" value={password} onChange={(e) => setPassword(e.target.value)} required placeholder="••••••••" />
                    </div>
                    <button type="submit" className="btn btn-primary" style={{ padding: '15px' }}>
                        Get Started
                    </button>
                </form>

                <p style={{ marginTop: '30px', textAlign: 'center', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                    Already have an account? <Link to="/login" style={{ color: 'var(--accent-primary)', fontWeight: '700', textDecoration: 'none' }}>Sign In</Link>
                </p>
            </div>
        </div>
    );
};

export default Register;

import React, { useEffect, useState, useRef } from 'react';
import { io } from 'socket.io-client';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Navigate } from 'react-router-dom';
import { Send, Hash, Users, Zap } from 'lucide-react';
import { format } from 'timeago.js';
import { motion, AnimatePresence } from 'framer-motion';

const Chat = () => {
    const { user } = useAuth();
    const [messages, setMessages] = useState([]);
    const [newMessage, setNewMessage] = useState('');
    const [socket, setSocket] = useState(null);
    const scrollRef = useRef();

    useEffect(() => {
        if (!user) return;

        const newSocket = io('http://localhost:5002');
        setSocket(newSocket);

        const fetchHistory = async () => {
            try {
                const config = { headers: { Authorization: `Bearer ${user.token}` } };
                const { data } = await axios.get('http://localhost:5002/api/chat/messages', config);
                setMessages(data);
            } catch (err) {
                console.error('History fetch failed');
            }
        };

        fetchHistory();

        newSocket.on('receive_message', (message) => {
            setMessages((prev) => [...prev, message]);
        });

        return () => newSocket.close();
    }, [user]);

    useEffect(() => {
        scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const handleSendMessage = (e) => {
        e.preventDefault();
        if (!newMessage.trim() || !socket) return;

        socket.emit('send_message', {
            senderId: user._id,
            content: newMessage
        });
        setNewMessage('');
    };

    if (!user) return <Navigate to="/login" />;

    return (
        <div className="fade-in" style={{ display: 'grid', gridTemplateColumns: '1fr 3fr', gap: '20px', height: 'calc(100vh - 120px)', padding: '0 15px 15px' }}>
            {/* Sidebar */}
            <div className="glass-card" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--accent-primary)' }}>
                    <Hash size={20} />
                    <h3 style={{ fontWeight: '700' }}>Channels</h3>
                </div>
                <div style={{ background: 'var(--bg-secondary)', padding: '12px', borderRadius: '12px', cursor: 'pointer', border: '1px solid var(--accent-primary)' }}>
                    <p style={{ fontWeight: '600', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        # general-public <Zap size={14} fill="currentColor" />
                    </p>
                </div>
                <div style={{ marginTop: 'auto', padding: '15px', borderRadius: '15px', background: 'linear-gradient(135deg, var(--bg-secondary), var(--bg-tertiary))' }}>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '10px' }}>ACTIVE USERS</p>
                    <div style={{ display: 'flex', gap: '8px' }}>
                         <img src={user.avatar} style={{ width: '32px', height: '32px', borderRadius: '50%' }} />
                         <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: '#10b981', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '0.7rem' }}>+12</div>
                    </div>
                </div>
            </div>

            {/* Chat Area */}
            <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden', position: 'relative' }}>
                <div className="messages-list">
                    <AnimatePresence>
                        {messages.map((msg, i) => (
                            <motion.div 
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                key={msg._id || i} 
                                className={`message ${msg.sender?._id === user._id ? 'user' : 'other'}`}
                            >
                                {msg.sender?._id !== user._id && (
                                    <p style={{ fontSize: '0.7rem', fontWeight: '700', marginBottom: '4px', opacity: 0.8 }}>
                                        {msg.sender?.name}
                                    </p>
                                )}
                                <p style={{ lineHeight: '1.5' }}>{msg.content}</p>
                                <span style={{ fontSize: '0.6rem', display: 'block', textAlign: 'right', marginTop: '4px', opacity: 0.7 }}>
                                    {format(msg.timestamp)}
                                </span>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                    <div ref={scrollRef} />
                </div>

                <form onSubmit={handleSendMessage} style={{ padding: '20px', borderTop: '1px solid var(--glass-border)', background: 'var(--glass-bg)', display: 'flex', gap: '10px' }}>
                    <input 
                        type="text" 
                        className="input-field" 
                        placeholder="Type a message..." 
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                    />
                    <button type="submit" className="btn btn-primary" style={{ width: '50px', height: '50px', padding: 0, borderRadius: '15px' }}>
                        <Send size={20} />
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Chat;

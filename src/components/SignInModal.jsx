import React, { useState } from 'react';
import '../App.css';

const SignInModal = ({ isOpen, onClose }) => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (name && email) {
            alert(`Welcome back, ${name}!\nWe have sent a verify code to ${email}.`);
            onClose();
            setName('');
            setEmail('');
        }
    };

    if (!isOpen) return null;

    return (
        <div className="modal" onClick={onClose}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <span className="close-modal" onClick={onClose}>&times;</span>
                <h2>Sign In</h2>
                <form id="signin-form" onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="signin-name">Name</label>
                        <input
                            type="text"
                            id="signin-name"
                            required
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="signin-email">Email</label>
                        <input
                            type="email"
                            id="signin-email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>
                    <button type="submit" className="btn btn-blue" style={{ width: '100%', marginTop: '1rem' }}>Sign In</button>
                </form>
            </div>
        </div>
    );
};

export default SignInModal;

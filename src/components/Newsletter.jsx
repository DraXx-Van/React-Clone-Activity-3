import React, { useState } from 'react';
import '../App.css';

const Newsletter = () => {
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const [isError, setIsError] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        const trimmedEmail = email.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (trimmedEmail === "") {
            setMessage("Please enter your email address.");
            setIsError(true);
            return;
        }

        if (!emailRegex.test(trimmedEmail)) {
            setMessage("Please enter a valid email address.");
            setIsError(true);
            return;
        }

        // Success
        setMessage("Thank you for subscribing!");
        setIsError(false);
        setEmail("");

        setTimeout(() => {
            setMessage("");
        }, 3000);
    };

    return (
        <section className="newsletter-section" id="newsletter">
            <h3>Stay in the loop</h3>
            <p>Subscribe for the latest updates on games, consoles and more.</p>
            <form id="newsletter-form" onSubmit={handleSubmit}>
                <input
                    type="email"
                    id="newsletter-email"
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    style={{ borderColor: isError ? 'red' : (message && !isError ? '#0070cc' : '#ccc') }}
                />
                <button type="submit" className="btn btn-blue">Subscribe</button>
                <p id="newsletter-error" style={{ color: isError ? 'red' : '#0070cc' }}>{message}</p>
            </form>
        </section>
    );
};

export default Newsletter;

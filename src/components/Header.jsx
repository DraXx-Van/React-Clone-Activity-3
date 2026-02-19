import React, { useState } from 'react';
import '../App.css';

const Header = ({ onSignInClick }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    return (
        <header className="header">
            <div className="nav-items">
                <div className="logo">
                    <img src="https://img.icons8.com/ios11/512/228BE6/play-station.png" alt="PlayStation Logo" />
                </div>

                <div className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
                    <a href="#">Games <i className="fa-solid fa-angle-down arrow"></i></a>
                    <a href="#">PS5 <i className="fa-solid fa-angle-down arrow"></i></a>
                    <a href="#">PS4 <i className="fa-solid fa-angle-down arrow"></i></a>
                    <a href="#">Services <i className="fa-solid fa-angle-down arrow"></i></a>
                    <a href="#">Accessories <i className="fa-solid fa-angle-down arrow"></i></a>
                </div>

                <div className="spacer"></div>

                <button className="badge-btn" onClick={onSignInClick}>Sign in</button>
                <i className="fa-solid fa-magnifying-glass" style={{ fontSize: '1.25rem' }}></i>
                <i
                    className={`fa-solid ${isMenuOpen ? 'fa-times' : 'fa-bars'} menu-toggle`}
                    id="menu-toggle"
                    onClick={toggleMenu}
                ></i>
            </div>
        </header>
    );
};

export default Header;

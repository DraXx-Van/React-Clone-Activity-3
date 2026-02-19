import React from 'react';
import '../App.css';
import psPlusBadge from '../assets/ps-plus-badge.svg';

const PSPlus = () => {
    return (
        <section className="ps-plus">
            <div className="ps-plus-img">
                <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/f/f4/PlayStation_Plus_second_logo_and_wordmark.svg/1280px-PlayStation_Plus_second_logo_and_wordmark.svg.png"
                    alt="PlayStation Plus Logo" />
            </div>
            <h5>Discover PlayStation Plus</h5>
            <p>Play hundreds of incredible PS5, PS4 and classic PlayStation games, and discover epic adventures, unique
                indies, family favourites, and everything in between.</p>
            <div className="ps-plus-cards-container">
                <div className="ps-plus-card">
                    <div className="box-shadow">
                    </div>
                    <img className="plus-card-img"
                        src="https://gmedia.playstation.com/is/image/SIEPDC/ps-plus-extra-image-block-desktop-01-en-16dec25?$4000px$"
                        alt="PlayStation Plus Extra" />
                    <div className="ps-plus-card-details">
                        <img src={psPlusBadge} alt="Plan Badge" />
                        <h3>PlayStation Plus Extra</h3>
                        <p>Download and play hundreds of PS5 and PS4 games from the Game Catalogue, on top of all
                            benefits from PlayStation Plus Essential.</p>
                    </div>
                </div>
                <div className="ps-plus-card">
                    <div className="box-shadow">
                    </div>
                    <img className="plus-card-img"
                        src="https://gmedia.playstation.com/is/image/SIEPDC/ps-plus-premium-image-block-desktop-02-en-18dec25?$4000px$"
                        alt="PlayStation Plus Premium" />
                    <div className="ps-plus-card-details">
                        <img src={psPlusBadge} alt="Plan Badge" />
                        <h3>PlayStation Plus Extra</h3>
                        <p>Download and play hundreds of PS5 and PS4 games from the Game Catalogue, on top of all
                            benefits from PlayStation Plus Essential.</p>
                    </div>
                </div>
                <div className="ps-plus-card">
                    <div className="box-shadow">
                    </div>
                    <img className="plus-card-img"
                        src="https://gmedia.playstation.com/is/image/SIEPDC/ps-plus-essential-image-block-desktop-01-en-15dec25?$4000px$"
                        alt="PlayStation Plus Essential" />
                    <div className="ps-plus-card-details">
                        <img src={psPlusBadge} alt="Plan Badge" />
                        <h3>PlayStation Plus Extra</h3>
                        <p>New games to play each month, online multiplayer, exclusive PS Store discounts and more,
                            available with all three PlayStation Plus membership plans.</p>
                    </div>
                </div>
            </div>
            <h2>Made with &hearts; by Dakshat Jain - 10663</h2>
        </section>
    );
};

export default PSPlus;

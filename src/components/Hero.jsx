import React from 'react';
import '../App.css';

const Hero = ({ backgroundImage }) => {
    const gradient = `linear-gradient(to right, rgba(0, 0, 0, 0.85) 0%, rgba(0, 0, 0, 0.6) 15%, rgba(0, 0, 0, 0.2) 60%, rgba(0, 0, 0, 0) 100%)`;

    const style = backgroundImage
        ? { backgroundImage: `${gradient}, url("${backgroundImage}")` }
        : {};

    return (
        <section className="hero" style={style}>
            <div className="hero-inner">
                <img src="https://gmedia.playstation.com/is/image/SIEPDC/saros-logo-02-en-13feb25?$1200px--t$" alt="Saros Logo" />
                <div className="hero-text">
                    <h1>Come back stronger</h1>
                    <p>
                        Master electrifying bullet ballet combat to overcome ferocious enemies
                        in the new game from Returnal creator Housemarque, available April
                        30th on PS5.
                    </p>
                </div>
                <div className="hero-actions">
                    <div className="btn-bg"><button className="btn">Pre-order now</button></div>
                </div>
            </div>
        </section>
    );
};

export default Hero;

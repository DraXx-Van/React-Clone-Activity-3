import React from 'react';
import '../App.css';

const CardsHero = ({ onCardClick }) => {
    const cards = [
        "https://gmedia.playstation.com/is/image/SIEPDC/HyperPop-Collection-dualsense-controller-keyart-01-en-15dec25?$1200px$",
        "https://gmedia.playstation.com/is/image/SIEPDC/range-games-2026-keyart-01-en-13jan26$en?$1200px$",
        "https://gmedia.playstation.com/is/image/SIEPDC/nba-2k26-season4-keyart-desktop-01-en-15dec25?$1200px$",
        "https://gmedia.playstation.com/is/image/SIEPDC/holiday-sale-2025-keyart-01-12dec25$en?$1200px$",
        "https://gmedia.playstation.com/is/image/SIEPDC/saros-keyart-01-en-03oct25?$1200px$"
    ];

    return (
        <section className="cards-hero">
            {cards.map((src, index) => (
                <div className="card-bg" key={index} onClick={() => onCardClick(src)}>
                    <img src={src} alt={`Card ${index + 1}`} />
                </div>
            ))}
        </section>
    );
};

export default CardsHero;

import React, { useState } from 'react';
import '../App.css';

const GameCollection = () => {
    const [activeTab, setActiveTab] = useState('new');

    return (
        <section className="ps-game-collection">
            <h3>Great PS4 & PS5 games out now or coming soon</h3>
            <div className="double-btn">
                <button
                    className="option-btn"
                    id="btn-new-releases"
                    style={activeTab === 'new' ? { backgroundColor: 'white', color: 'black' } : {}}
                    onClick={() => setActiveTab('new')}
                >
                    New releases
                </button>
                <button
                    className="option-btn"
                    id="btn-coming-soon"
                    style={activeTab === 'coming' ? { backgroundColor: 'white', color: 'black' } : {}}
                    onClick={() => setActiveTab('coming')}
                >
                    Coming soon
                </button>
            </div>

            {/* New Releases Grid */}
            <div className={`games-grid ${activeTab === 'new' ? '' : 'hidden'}`} id="grid-new-releases">
                <div className="games-card"><img className="card-img" src="https://gmedia.playstation.com/is/image/SIEPDC/Arc-Raiders-packshot-01-04sep25" alt="" /><p>Arc raiders</p></div>
                <div className="games-card"><img src="https://gmedia.playstation.com/is/image/SIEPDC/astro-bot-store-art-01-en-04jul24" alt="" /><p>Astro Bot</p></div>
                <div className="games-card"><img src="https://gmedia.playstation.com/is/image/SIEPDC/forza-horizon-5-keyart-mobile-01-12mar25" alt="" /><p>Forza Horizon 5</p></div>
                <div className="games-card"><img src="https://gmedia.playstation.com/is/image/SIEPDC/Borderlands-4-packshot-01-en-28oct25" alt="" /><p>Borderlands 4</p></div>
                <div className="games-card"><img src="https://gmedia.playstation.com/is/image/SIEPDC/Call-of-duty-black-ops-7-pack-28aug25" alt="" /><p>Call of Duty: Black Ops 7</p></div>
                <div className="games-card"><img src="https://gmedia.playstation.com/is/image/SIEPDC/death-stranding-2-packshot-04-en-10mar25" alt="" /><p>Death Stranding 2</p></div>
                <div className="games-card"><img src="https://gmedia.playstation.com/is/image/SIEPDC/ea-sports-fc-26-packshot-01-en-04jul25" alt="" /><p>EA Sports FC 26</p></div>
                <div className="games-card"><img src="https://gmedia.playstation.com/is/image/SIEPDC/grand-theft-auto-vi-store-01-en-06may25" alt="" /><p>Grand Theft Auto VI</p></div>
                <div className="games-card"><img src="https://gmedia.playstation.com/is/image/SIEPDC/007-first-light-packshot-01-en-02jul25" alt="" /><p>007: First Light</p></div>
                <div className="games-card"><img src="https://gmedia.playstation.com/is/image/SIEPDC/resident-evil-requiem-key-art-square-01-en-02oct25" alt="" /><p>Resident Evil: Requiem</p></div>
                <div className="games-card"><img src="https://gmedia.playstation.com/is/image/SIEPDC/wolverine-packshot-01-en-30sept25" alt="" /><p>Marvel's Wolverine</p></div>
            </div>

            {/* Coming Soon Grid */}
            <div className={`games-grid ${activeTab === 'coming' ? '' : 'hidden'}`} id="grid-coming-soon">
                <div className="games-card"><img className="card-img" src="https://gmedia.playstation.com/is/image/SIEPDC/ea-sports-fc-26-packshot-01-en-04jul25" alt="" /><p>EA Sports FC 26</p></div>
                <div className="games-card"><img className="card-img" src="https://gmedia.playstation.com/is/image/SIEPDC/grand-theft-auto-vi-store-01-en-06may25" alt="" /><p>Grand Theft Auto VI</p></div>
                <div className="games-card"><img className="card-img" src="https://gmedia.playstation.com/is/image/SIEPDC/007-first-light-packshot-01-en-02jul25" alt="" /><p>007: First Light</p></div>
                <div className="games-card"><img className="card-img" src="https://gmedia.playstation.com/is/image/SIEPDC/resident-evil-requiem-key-art-square-01-en-02oct25" alt="" /><p>Resident Evil: Requiem</p></div>
                <div className="games-card"><img className="card-img" src="https://gmedia.playstation.com/is/image/SIEPDC/wolverine-packshot-01-en-30sept25" alt="" /><p>Marvel's Wolverine</p></div>
                <div className="games-card"><img className="card-img" src="https://gmedia.playstation.com/is/image/SIEPDC/pragmata-packshot-01-en-15nov24" alt="" /><p>Pragmata</p></div>
            </div>
        </section>
    );
};

export default GameCollection;

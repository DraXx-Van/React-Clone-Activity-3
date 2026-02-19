import React from 'react';
import '../App.css';

const PS5Section = () => {
    return (
        <section className="ps5">
            <div className="container-grid">
                <div className="details">
                    <h2>Discover all PS5 consoles and accessories</h2>
                    <h3>PlayStation 5 Console</h3>
                    <p>Experience an all-new generation of incredible PlayStation games.</p>
                    <div>
                        <div className="btn-bg btn-blue-border"><button className="btn btn-blue">Find out more</button></div>
                        <div className="btn-bg"><button className="btn">Buy now</button></div>
                    </div>
                </div>
                <div className="details-img">
                    <img src="https://gmedia.playstation.com/is/image/SIEPDC/ps5-slim-disc-console-featured-hardware-image-block-02-en-15nov23?$1600px$"
                        alt="PS5 Console" />
                </div>
            </div>
            <div className="ps5-details">
                <div className="container-ps5-items">
                    <div className="ps5-item">
                        <div className="card-bg pad">
                            <img className="img-shadow"
                                src="https://gmedia.playstation.com/is/image/SIEPDC/ps5-slim-disc-console-featured-hardware-image-block-02-en-15nov23?$1200px$"
                                alt="PS5 Console" />
                        </div>
                        <h5>Ps5 console</h5>
                    </div>
                    <div className="ps5-item">
                        <div className="card-bg pad">
                            <img className="img-shadow"
                                src="https://gmedia.playstation.com/is/image/SIEPDC/dualsense-range-stacked-image-block-01-en-11feb22?$1200px$"
                                alt="DualSense Controller" />
                        </div>
                        <h5>DualSense™ Wireless Controller</h5>
                    </div>
                    <div className="ps5-item">
                        <div className="card-bg pad">
                            <img className="img-shadow"
                                src="https://gmedia.playstation.com/is/image/SIEPDC/PULSE-Elite-headset-thumbnail-01-en-08sep23?$1200px$"
                                alt="Pulse Elite Headset" />
                        </div>
                        <h5>PULSE Elite™ Wireless Headset</h5>
                    </div>
                    <div className="ps5-item">
                        <div className="card-bg pad">
                            <img className="img-shadow"
                                src="https://gmedia.playstation.com/is/image/SIEPDC/PULSE-Explore-earbuds-image-block-01-en-08sep23?$1200px$"
                                alt="Pulse Explore Earbuds" />
                        </div>
                        <h5>PULSE Explore™ Wireless Earbuds</h5>
                    </div>
                    <div className="ps5-item">
                        <div className="card-bg pad">
                            <img className="img-shadow"
                                src="https://gmedia.playstation.com/is/image/SIEPDC/dualsense-edge-featured-hardware-image-block-01-en-11aug23?$1200px$"
                                alt="DualSense Edge" />
                        </div>
                        <h5>DualSense Edge™ Wireless</h5>
                    </div>
                    <div className="ps5-item">
                        <div className="card-bg pad">
                            <img className="img-shadow"
                                src="https://gmedia.playstation.com/is/image/SIEPDC/access-controller-featured-hardware-image-block-01-en-12oct23?$1200px$"
                                alt="Access Controller" />
                        </div>
                        <h5>Access™ Controller</h5>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default PS5Section;

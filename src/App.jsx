import React, { useState } from 'react';
import './App.css';
import Header from './components/Header';
import Hero from './components/Hero';
import CardsHero from './components/CardsHero';
import PS5Section from './components/PS5Section';
import GameCollection from './components/GameCollection';
import PSPlus from './components/PSPlus';
import Newsletter from './components/Newsletter';
import SignInModal from './components/SignInModal';

function App() {
  const [heroBg, setHeroBg] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <div className="sonybar">
        <img src="https://freepngimg.com/thumb/sony/7-2-sony-picture.png" alt="Sony Logo" />
      </div>

      <Header onSignInClick={() => setIsModalOpen(true)} />

      <main>
        <Hero backgroundImage={heroBg} />
        <CardsHero onCardClick={setHeroBg} />
        <PS5Section />
        <GameCollection />
        <PSPlus />
        <Newsletter />
      </main>

      <SignInModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
}

export default App;

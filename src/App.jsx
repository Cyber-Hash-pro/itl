import React from 'react';
import Navbar from './components/layout/Navbar';
import Hero from './components/sections/Hero';
import NorthStar from './components/sections/NorthStar';
import Founder from './components/sections/Founder';
import Solution from './components/sections/Solution';
import Methodology from './components/sections/Methodology';
import Impact from './components/sections/Impact';

function App() {
  return (
    <div className="min-h-screen bg-[#050B08] text-white font-sans selection:bg-itl-gold selection:text-black overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <NorthStar />
        <Founder />
        <Solution />
        <Methodology />
        <Impact />
      </main>
    </div>
  );
}

export default App;

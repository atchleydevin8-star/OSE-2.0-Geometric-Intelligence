
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="text-center">
      <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-green-400">
        OSE 2.0: Geometric Intelligence
      </h1>
      <p className="mt-4 max-w-3xl mx-auto text-lg text-gray-400">
        Visualizing Geometric-Semantic Compression for OSE Pattern Architecture
      </p>
    </header>
  );
};

export default Header;

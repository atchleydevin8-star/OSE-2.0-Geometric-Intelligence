
import React from 'react';

interface SectionTitleProps {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
}

const SectionTitle: React.FC<SectionTitleProps> = ({ icon, title, subtitle }) => {
  return (
    <div className="text-center mb-12">
      <div className="inline-flex items-center justify-center w-16 h-16 mb-4 text-purple-400 bg-gray-800 rounded-full">
        {icon}
      </div>
      <h2 className="text-3xl sm:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-gray-200 to-gray-400">{title}</h2>
      <p className="mt-2 text-lg text-gray-400 max-w-2xl mx-auto">{subtitle}</p>
    </div>
  );
};

export default SectionTitle;

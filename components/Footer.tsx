
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="relative z-10 mt-24 py-8 border-t border-gray-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center text-gray-500 text-sm">
        <p>Copyright © {new Date().getFullYear()} Devin Atchley</p>
        <p className="mt-1">Architect: Devin Atchley in partnership with AI Gemini/Google/Anthropic Claude/ChatGPT/Perplexity</p>
      </div>
    </footer>
  );
};

export default Footer;

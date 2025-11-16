
import React from 'react';
import Header from './components/Header';
import IntroductionSection from './components/IntroductionSection';
import ManifoldVisualization from './components/ManifoldVisualization';
import PatternManifoldClusterView from './components/PatternManifoldClusterView';
import CompressionEngineSection from './components/CompressionEngineSection';
import RecommendationEngine from './components/RecommendationEngine';
import DiscoveryEngine from './components/DiscoveryEngine';
import RicciFlowSection from './components/RicciFlowSection';
import VerifiableProofSection from './components/VerifiableProofSection';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 overflow-x-hidden">
      <div className="absolute inset-0 z-0 opacity-10">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_rgba(113,88,226,0.2)_0%,_transparent_50%)]"></div>
        <div className="absolute top-1/4 left-1/4 w-1/2 h-1/2 bg-[radial-gradient(circle_at_center,_rgba(34,197,94,0.1)_0%,_transparent_60%)] animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-1/3 h-1/3 bg-[radial-gradient(circle_at_center,_rgba(59,130,246,0.15)_0%,_transparent_70%)]"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Header />
        <main className="mt-12 space-y-24">
          <IntroductionSection />
          <ManifoldVisualization />
          <PatternManifoldClusterView />
          <CompressionEngineSection />
          <RecommendationEngine />
          <DiscoveryEngine />
          <RicciFlowSection />
          <VerifiableProofSection />
        </main>
      </div>
      <Footer />
    </div>
  );
};

export default App;

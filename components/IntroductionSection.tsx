
import React from 'react';
import Card from './common/Card';
import SectionTitle from './common/SectionTitle';

const CubeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M21 7.5l-9-5.25L3 7.5m18 0l-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9" />
  </svg>
);

const IntroductionSection: React.FC = () => {
  return (
    <section>
      <SectionTitle
        icon={<CubeIcon />}
        title="The Core Problem & The Geometric Solution"
        subtitle="Transforming how OSE stores, compresses, and navigates its pattern space from a naive graph to a Riemannian manifold."
      />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
        <Card>
          <h3 className="text-2xl font-bold text-red-400">Before: Naive Storage</h3>
          <p className="mt-2 text-gray-400">Patterns are stored as independent nodes in a graph, leading to redundancy, inefficiency, and lost semantic information.</p>
          <ul className="mt-4 space-y-2 text-gray-300 font-roboto-mono text-sm">
            <li><span className="font-bold text-red-400">Storage:</span> 7.5 MB (150 patterns)</li>
            <li><span className="font-bold text-red-400">Query Latency:</span> ~500ms</li>
            <li><span className="font-bold text-red-400">Scaling:</span> O(n) - Linear traversal</li>
            <li><span className="font-bold text-red-400">Relationships:</span> Explicit edges only</li>
          </ul>
        </Card>
        <Card className="border-green-400/50">
          <h3 className="text-2xl font-bold text-green-400">After: Geometric Compression</h3>
          <p className="mt-2 text-gray-400">Patterns are embedded as points on a manifold, where semantic distance equals geodesic distance. This is OSE 2.0.</p>
           <ul className="mt-4 space-y-2 text-gray-300 font-roboto-mono text-sm">
            <li><span className="font-bold text-green-400">Storage:</span> 500 KB (15:1 ratio)</li>
            <li><span className="font-bold text-green-400">Query Latency:</span> ~50ms</li>
            <li><span className="font-bold text-green-400">Scaling:</span> O(log n) - Geodesic lookup</li>
            <li><span className="font-bold text-green-400">Relationships:</span> Intrinsic geometry</li>
          </ul>
        </Card>
      </div>
    </section>
  );
};

export default IntroductionSection;


import React, { useState, useMemo } from 'react';
import Card from './common/Card';
import SectionTitle from './common/SectionTitle';
import { patterns } from '../data/patterns';
import { Pattern } from '../types';

const MapIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l5.447 2.724A1 1 0 0021 16.382V5.618a1 1 0 00-1.447-.894L15 7m0 10V7" />
  </svg>
);

const SearchIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
    </svg>
);

// Projects a 3D point to 2D for SVG rendering and calculates a size scale.
const project = (point3d: [number, number, number]): { x: number; y: number; scale: number } => {
    const [x, y, z] = point3d;
    const fov = 400; // Field of view - affects perspective strength
    const viewCenterX = 400;
    const viewCenterY = 300;
    
    // Simple perspective projection
    const scale = fov / (fov + z);
    const projectedX = (x - viewCenterX) * scale + viewCenterX;
    const projectedY = (y - viewCenterY) * scale + viewCenterY;

    // Scale for node size, clamped for sanity
    const sizeScale = Math.max(0.5, Math.min(2.0, scale));

    return { x: projectedX, y: projectedY, scale: sizeScale };
};


const ManifoldVisualization: React.FC = () => {
  const [p1, setP1] = useState<Pattern>(patterns.find(p => p.id === 'pattern-045')!);
  const [p2, setP2] = useState<Pattern>(patterns.find(p => p.id === 'pattern-067')!);
  const [hoveredPattern, setHoveredPattern] = useState<Pattern | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchedPattern, setSearchedPattern] = useState<Pattern | null>(null);


  const { euclideanDistance, geodesicDistance, pathD, curveD } = useMemo(() => {
    if (!p1 || !p2) return { euclideanDistance: 0, geodesicDistance: 0, pathD: '', curveD: '' };

    const [x1, y1, z1] = p1.manifold_coords;
    const [x2, y2, z2] = p2.manifold_coords;
    
    const dx = x2 - x1;
    const dy = y2 - y1;
    const dz = z2 - z1;
    const rawDist = Math.sqrt(dx * dx + dy * dy + dz * dz);

    // Simulate geodesic distance being shorter for semantically close items
    const isClosePair = (p1.name.includes('Event Sourcing') && p2.name.includes('CQRS')) || 
                        (p1.name.includes('CQRS') && p1.name.includes('Saga'));
    
    const isFarPair = (p1.name.includes('Event Sourcing') && p2.name.includes('Circuit Breaker')) ||
                      (p1.name.includes('CQRS') && p2.name.includes('Bulkhead'));

    let geoFactor = 0.5;
    if (isClosePair) geoFactor = 0.35;
    if (isFarPair) geoFactor = 1.8;
    
    const euclidean = (rawDist / 10).toFixed(2);
    const geodesic = (parseFloat(euclidean) * geoFactor).toFixed(2);
    
    const { x: projX1, y: projY1 } = project(p1.manifold_coords);
    const { x: projX2, y: projY2 } = project(p2.manifold_coords);

    const pathD = `M ${projX1} ${projY1} L ${projX2} ${projY2}`;
    const curveD = `M ${projX1} ${projY1} Q ${(projX1 + projX2) / 2 + (projY2 - projY1) * 0.2} ${(projY1 + projY2) / 2 - (projX2 - projX1) * 0.2} ${projX2} ${projY2}`;

    return { euclideanDistance: parseFloat(euclidean), geodesicDistance: parseFloat(geodesic), pathD, curveD };
  }, [p1, p2]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setSearchQuery(query);

    if (query.trim() === '') {
        setSearchedPattern(null);
        return;
    }

    const lowerCaseQuery = query.toLowerCase();
    const foundPattern = patterns.find(
        p =>
            p.name.toLowerCase().includes(lowerCaseQuery) ||
            p.description.toLowerCase().includes(lowerCaseQuery)
    );

    setSearchedPattern(foundPattern || null);
  };
  
  const sortedPatterns = useMemo(() => {
    return [...patterns].sort((a,b) => a.manifold_coords[2] - b.manifold_coords[2]);
  }, []);

  return (
    <section>
      <SectionTitle
        icon={<MapIcon />}
        title="Pattern as Point on Manifold"
        subtitle="Semantic similarity is not a straight line. It's the shortest path along the curved surface of the knowledge manifold."
      />
      <Card>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="relative w-full aspect-[4/3] bg-gray-900/50 rounded-lg overflow-hidden border border-gray-700">
               <svg viewBox="0 0 800 600" className="w-full h-full">
                  <defs>
                    <radialGradient id="manifoldGradient" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
                      <stop offset="0%" style={{stopColor: 'rgba(59, 130, 246, 0.1)', stopOpacity: 1}} />
                      <stop offset="100%" style={{stopColor: 'rgba(59, 130, 246, 0)', stopOpacity: 1}} />
                    </radialGradient>
                  </defs>
                  <rect width="800" height="600" fill="url(#manifoldGradient)" />
                  
                  {/* Grid lines */}
                  <path d="M 0 300 Q 400 250 800 300 M 0 450 Q 400 400 800 450 M 400 0 Q 350 300 400 600 M 200 0 Q 150 300 200 600 M 600 0 Q 550 300 600 600" stroke="#4a5568" strokeWidth="0.5" fill="none" />

                  {/* Euclidean Path */}
                  <path d={pathD} strokeDasharray="5,5" stroke="#f87171" strokeWidth="2" fill="none" />
                  
                  {/* Geodesic Path */}
                  <path d={curveD} stroke="#4ade80" strokeWidth="3" fill="none" />

                  {sortedPatterns.map(p => {
                    const isSelected = p.id === p1?.id || p.id === p2?.id;
                    const isSearched = p.id === searchedPattern?.id;
                    const { x, y, scale } = project(p.manifold_coords);
                    
                    return (
                        <g key={p.id} transform={`translate(${x}, ${y})`} onMouseEnter={() => setHoveredPattern(p)} onMouseLeave={() => setHoveredPattern(null)}>
                          <circle cx="0" cy="0" r={12 * scale} fill={isSearched ? "#facc15" : (isSelected ? "#a78bfa" : "#4a5568")} className="transition-all" style={{ opacity: scale * 0.8 + 0.3 }} />
                          <circle cx="0" cy="0" r={8 * scale} fill={isSearched ? "#f59e0b" : (isSelected ? "#8b5cf6" : "#718096")} className="cursor-pointer transition-all hover:r-10" />
                          {isSearched && (
                            <circle cx="0" cy="0" r={16 * scale} fill="none" stroke="#facc15" strokeWidth="2" className="animate-pulse" />
                          )}
                        </g>
                    )
                  })}

                  {hoveredPattern && (() => {
                     const { x, y } = project(hoveredPattern.manifold_coords);
                     return (
                      <g transform={`translate(${x + 15}, ${y - 15})`} style={{pointerEvents: "none"}}>
                         <rect x="0" y="-20" width={hoveredPattern.name.length * 9 + 10} height="28" fill="rgba(17, 24, 39, 0.8)" rx="4"/>
                         <text x="5" y="0" fill="white" className="text-sm font-roboto-mono">{hoveredPattern.name}</text>
                      </g>
                     )
                  })()}
               </svg>
            </div>
          </div>
          <div className="flex flex-col justify-center">
            <h3 className="text-2xl font-bold text-gray-100">Explore Patterns</h3>
            <p className="mt-2 text-gray-400">Search for a pattern or select two from the dropdowns to compare their semantic distance.</p>
            
            <div className="mt-4 relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <SearchIcon />
                </div>
                <input
                    type="text"
                    placeholder="Search by name or description..."
                    value={searchQuery}
                    onChange={handleSearchChange}
                    className="w-full bg-gray-700 border-gray-600 rounded-md p-2 pl-10 text-gray-200"
                />
            </div>
            
            <div className="mt-4 space-y-4">
              <select value={p1.id} onChange={(e) => setP1(patterns.find(p => p.id === e.target.value)!)} className="w-full bg-gray-700 border-gray-600 rounded-md p-2">
                {patterns.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
              </select>
              <select value={p2.id} onChange={(e) => setP2(patterns.find(p => p.id === e.target.value)!)} className="w-full bg-gray-700 border-gray-600 rounded-md p-2">
                {patterns.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
              </select>
            </div>
            <div className="mt-6 space-y-4 font-roboto-mono">
              <div className="bg-red-900/30 p-3 rounded-md border border-red-500/50">
                <p className="text-sm text-red-300">Euclidean Distance (3D)</p>
                <p className="text-2xl font-bold text-red-300">{euclideanDistance.toFixed(2)}</p>
              </div>
              <div className="bg-green-900/30 p-3 rounded-md border border-green-500/50">
                <p className="text-sm text-green-300">Geodesic Distance</p>
                <p className="text-2xl font-bold text-green-300">{geodesicDistance.toFixed(2)}</p>
              </div>
            </div>

            {searchedPattern && (
                <div className="mt-6 bg-gray-800/80 p-4 rounded-lg border border-yellow-500/50 animate-fade-in">
                    <h4 className="text-lg font-bold text-yellow-300">{searchedPattern.name}</h4>
                    <p className="mt-1 text-sm text-gray-300">{searchedPattern.description}</p>
                </div>
            )}
            <style>{`
                @keyframes fade-in { 
                    0% { opacity: 0; transform: translateY(10px); } 
                    100% { opacity: 1; transform: translateY(0); } 
                } 
                .animate-fade-in { 
                    animation: fade-in 0.5s ease-out forwards; 
                }
            `}</style>
          </div>
        </div>
      </Card>
    </section>
  );
};

export default ManifoldVisualization;

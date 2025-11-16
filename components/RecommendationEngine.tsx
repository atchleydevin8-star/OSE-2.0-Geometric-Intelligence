import React, { useState } from 'react';
import Card from './common/Card';
import SectionTitle from './common/SectionTitle';

const LightBulbIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.898 20.572L16.5 21.75l-.398-1.178a3.375 3.375 0 00-2.455-2.456L12.75 18l1.178-.398a3.375 3.375 0 002.455-2.456L16.5 14.25l.398 1.178a3.375 3.375 0 002.456 2.456L20.25 18l-1.178.398a3.375 3.375 0 00-2.456 2.456z" />
    </svg>
);

const RecommendationEngine: React.FC = () => {
    const [animationStep, setAnimationStep] = useState(0);

    const handleSearch = () => {
        if (animationStep > 0) {
            setAnimationStep(0);
            return;
        }
        setAnimationStep(1);
        setTimeout(() => setAnimationStep(2), 2000);
        setTimeout(() => setAnimationStep(3), 4000);
        setTimeout(() => setAnimationStep(4), 5500);
    };

    const getButtonText = () => {
        if (animationStep === 0) return 'Find Optimal Patterns';
        if (animationStep < 4) return 'Navigating Manifold...';
        return 'Reset';
    };

    const getExplanation = () => {
        if (animationStep <= 1) return "User requirements are mapped to a point on the manifold.";
        if (animationStep === 2) return "A geodesic path finds the nearest base pattern ('Event Sourcing').";
        if (animationStep === 3) return "Parallel transport identifies semantically related companion patterns.";
        if (animationStep === 4) return "A Sheaf Cohomology check filters for consistency, rejecting patterns with 'gluing obstructions'.";
        return "User requirements are mapped to a point on the manifold.";
    }

    return (
        <section>
            <SectionTitle
                icon={<LightBulbIcon />}
                title="Recommendation via Parallel Transport"
                subtitle="Finding the optimal patterns is no longer a search, but a direct navigation along the manifold's geodesic fiber bundles."
            />
            <Card>
                <div className="flex flex-col lg:flex-row gap-8">
                    <div className="w-full lg:w-1/3">
                        <h3 className="text-xl font-bold">Recommendation Pipeline</h3>
                        <p className="text-gray-400 mt-1 text-sm h-12">{getExplanation()}</p>
                        <div className="mt-2 p-4 rounded-lg bg-gray-700/50 font-roboto-mono text-sm">
                            <p>latency: &lt; 100ms</p>
                            <p>throughput: &gt; 10k rps</p>
                            <p>consistency: eventual</p>
                        </div>
                        <button onClick={handleSearch} disabled={animationStep > 0 && animationStep < 4} className="mt-6 w-full bg-purple-600 hover:bg-purple-700 disabled:bg-gray-500 text-white font-bold py-2 px-4 rounded-lg transition-all">
                            {getButtonText()}
                        </button>
                    </div>
                    <div className="w-full lg:w-2/3">
                        <h3 className="text-xl font-bold">Geodesic Navigation</h3>
                        <div className="relative w-full aspect-video bg-gray-900/50 rounded-lg mt-2 border border-gray-700 p-4">
                            <svg viewBox="0 0 400 200" className="w-full h-full">
                                <style>{`
                                    .geo-path { stroke-dasharray: 500; stroke-dashoffset: 500; animation: draw 2s ease-out forwards; }
                                    .transport-path { stroke-dasharray: 100; stroke-dashoffset: 100; animation: draw 1s ease-out 2s forwards; }
                                    .node-pop { transform-origin: center; animation: pop 0.5s ease-out forwards; }
                                    .base-pop { animation-delay: 1.8s; }
                                    .companion-pop { animation-delay: 2.8s; }
                                    .rejected-cross { stroke: #f87171; stroke-width: 2; stroke-dasharray: 50; stroke-dashoffset: 50; animation: draw 0.5s ease-out 5s forwards;}
                                    @keyframes draw { to { stroke-dashoffset: 0; } }
                                    @keyframes pop { 0% { transform: scale(0); } 100% { transform: scale(1); } }
                                    @keyframes flash-green { 0%, 100% { fill: #4ade80; } 50% { fill: #86efac; } }
                                `}</style>

                                {animationStep >= 1 && (
                                    <g className="node-pop">
                                        <circle cx="50" cy="150" r="8" fill="#facc15" />
                                        <text x="62" y="155" fill="#facc15" fontSize="10">Constraints</text>
                                    </g>
                                )}

                                {animationStep >= 2 && <>
                                    <g className="node-pop base-pop">
                                        <circle cx="200" cy="50" r="8" fill={animationStep >= 4 ? '#4ade80' : '#8b5cf6'} style={{animation: animationStep >= 4 ? 'flash-green 1s infinite' : 'none'}}/>
                                        <text x="180" y="40" fill="#a78bfa" fontSize="10">Event Sourcing</text>
                                    </g>
                                    <path d="M 50 150 Q 125 100 200 50" stroke="#a78bfa" strokeWidth="2" fill="none" className="geo-path" />
                                </>}
                                
                                {animationStep >= 3 && <>
                                    <g className="node-pop companion-pop">
                                        <circle cx="250" cy="80" r="8" fill={animationStep >= 4 ? '#4ade80' : '#60a5fa'} style={{animation: animationStep >= 4 ? 'flash-green 1s infinite' : 'none'}}/>
                                        <text x="262" y="85" fill="#93c5fd" fontSize="10">CQRS</text>
                                    </g>
                                    <g className="node-pop companion-pop" style={{animationDelay: '3s'}}>
                                        <circle cx="220" cy="120" r="8" fill={animationStep >= 4 ? '#4ade80' : '#60a5fa'} style={{animation: animationStep >= 4 ? 'flash-green 1s infinite' : 'none'}}/>
                                        <text x="232" y="125" fill="#93c5fd" fontSize="10">Saga</text>
                                    </g>
                                    <g className="node-pop companion-pop" style={{animationDelay: '3.2s'}}>
                                        <circle cx="280" cy="40" r="8" fill={animationStep >= 4 ? '#f87171' : '#60a5fa'} />
                                        <text x="292" y="45" fill="#93c5fd" fontSize="10">Idempotent Consumer</text>
                                    </g>
                                    
                                    <path d="M 200 50 L 250 80" stroke="#60a5fa" strokeDasharray="3 3" strokeWidth="1.5" fill="none" className="transport-path" />
                                    <path d="M 200 50 L 220 120" stroke="#60a5fa" strokeDasharray="3 3" strokeWidth="1.5" fill="none" className="transport-path" style={{animationDelay: '2.2s'}} />
                                    <path d="M 200 50 L 280 40" stroke="#60a5fa" strokeDasharray="3 3" strokeWidth="1.5" fill="none" className="transport-path" style={{animationDelay: '2.4s'}} />
                                </>}

                                {animationStep >= 4 && (
                                    <g>
                                        <path d="M 270 30 L 290 50" className="rejected-cross" />
                                        <path d="M 290 30 L 270 50" className="rejected-cross" />
                                        <text x="210" y="170" fill="#f87171" fontSize="10" className="node-pop" style={{animationDelay: '5s'}}>Obstruction Detected</text>
                                    </g>
                                )}

                                {animationStep === 0 && <text x="50%" y="50%" textAnchor="middle" fill="#6b7280">Click button to visualize</text>}
                            </svg>
                        </div>
                    </div>
                </div>
            </Card>
        </section>
    );
};

export default RecommendationEngine;
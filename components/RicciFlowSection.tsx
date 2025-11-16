
import React, { useState, useEffect } from 'react';
import Card from './common/Card';
import SectionTitle from './common/SectionTitle';

const ClockIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

const phases = [
    {
        name: "Exploration (Months 0-3)",
        description: "High Ricci curvature. The pattern space is rough and uncertain as the system experiments with recommendations.",
        curvature: 8,
    },
    {
        name: "Crystallization Begins (Months 3-6)",
        description: "Ricci curvature decreases. Successful patterns sink into low-curvature regions, and confidence scores stabilize.",
        curvature: 4,
    },
    {
        name: "Crystallized (Months 6-12)",
        description: "Low Ricci curvature. The pattern manifold is smooth and well-understood, leading to high-confidence recommendations.",
        curvature: 1,
    },
    {
        name: "New Discovery (Month 12+)",
        description: "An occasional spike. An emergent pattern creates a new high-curvature region, starting a new cycle of learning.",
        curvature: 6,
    },
];

const RicciFlowSection: React.FC = () => {
    const [phaseIndex, setPhaseIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setPhaseIndex((prev) => (prev + 1) % phases.length);
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    const currentPhase = phases[phaseIndex];

    return (
        <section>
            <SectionTitle
                icon={<ClockIcon />}
                title="Ricci Flow for Task Rhythm Phases"
                subtitle="The pattern manifold evolves over time, using Ricci flow to smooth out irregularities and reveal its true geometric structure."
            />
            <Card>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                    <div className="w-full aspect-square relative bg-gray-900/50 rounded-lg border border-gray-700">
                        <svg viewBox="0 0 100 100" className="w-full h-full">
                            <defs>
                                <filter id="turbulence" x="0" y="0" width="100%" height="100%">
                                    <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="3" seed={phaseIndex} stitchTiles="stitch"/>
                                    <feDisplacementMap in="SourceGraphic" scale={currentPhase.curvature} />
                                </filter>
                            </defs>
                            <path d="M 10 50 Q 50 50 90 50" stroke="#8b5cf6" strokeWidth="0.5" filter="url(#turbulence)" className="transition-all duration-1000 ease-in-out" />
                            <path d="M 50 10 Q 50 50 50 90" stroke="#8b5cf6" strokeWidth="0.5" filter="url(#turbulence)" className="transition-all duration-1000 ease-in-out" />
                        </svg>
                    </div>
                    <div>
                        <div className="flex space-x-2 mb-4">
                            {phases.map((_, index) => (
                                <div key={index} className="w-full h-2 rounded-full bg-gray-700">
                                    <div
                                        className={`h-2 rounded-full ${index === phaseIndex ? 'bg-purple-500' : ''}`}
                                        style={index === phaseIndex ? { animation: 'progress 3s linear forwards' } : {}}
                                    ></div>
                                </div>
                            ))}
                            <style>{`@keyframes progress { 0% { width: 0%; } 100% { width: 100%; } }`}</style>
                        </div>
                        <h3 className="text-2xl font-bold text-purple-400">{currentPhase.name}</h3>
                        <p className="mt-2 text-gray-300">{currentPhase.description}</p>
                        <p className="mt-4 font-roboto-mono text-sm text-gray-400">∂g/∂t = -2 Ric(g)</p>
                    </div>
                </div>
            </Card>
        </section>
    );
};

export default RicciFlowSection;

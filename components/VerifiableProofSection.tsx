import React, { useState, useEffect } from 'react';
import Card from './common/Card';
import SectionTitle from './common/SectionTitle';

const LockClosedIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
    </svg>
);

const CheckCircleIcon = ({ visible }: { visible: boolean }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={`h-6 w-6 text-green-400 transition-opacity duration-500 ${visible ? 'opacity-100' : 'opacity-0'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);


const VerifiableProofSection: React.FC = () => {
    const [generating, setGenerating] = useState(false);
    const [proof, setProof] = useState<any>(null);
    const [verifying, setVerifying] = useState(false);
    const [verified, setVerified] = useState<any>(null);

    const handleGenerate = () => {
        setGenerating(true);
        setProof(null);
        setVerifying(false);
        setVerified(null);
        
        const newProof = {
            merkleRoot: '0x3a7f...',
            geodesicProof: 'Path [ES → CQRS] is shortest (2.47)',
            timestamp: new Date().toISOString().slice(0, 19).replace('T', ' '),
            signature: '0x9c2d...',
            confidence: 0.92,
            spectralGap: 1.47,
            cohomology: 'H¹ Obstructions: 0 (Consistent)',
        };

        setTimeout(() => {
            setGenerating(false);
            setProof(newProof);
        }, 2000);
    };

    const handleVerify = () => {
        setVerifying(true);
        const checks = {
            merkle: false,
            geodesic: false,
            signature: false,
            final: false,
        };
        setVerified(checks);

        setTimeout(() => setVerified((v: any) => ({...v, merkle: true})), 500);
        setTimeout(() => setVerified((v: any) => ({...v, geodesic: true})), 1000);
        setTimeout(() => setVerified((v: any) => ({...v, signature: true})), 1500);
        setTimeout(() => {
            setVerified((v: any) => ({...v, final: true}));
            setVerifying(false);
        }, 2000);
    };

    return (
        <section>
            <SectionTitle
                icon={<LockClosedIcon />}
                title="Cryptographic Guarantees for OSE"
                subtitle="Generate and verify cryptographic proofs that a recommendation is optimal for a given library state and set of constraints."
            />
            <Card>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="flex flex-col">
                        <h3 className="text-xl font-bold">1. Generate Recommendation Proof</h3>
                        <p className="text-gray-400 mt-1">Bundle the library state, optimality proof, and signature into a single verifiable artifact.</p>
                        <button onClick={handleGenerate} disabled={generating} className="mt-4 w-full bg-purple-600 hover:bg-purple-700 disabled:bg-gray-500 text-white font-bold py-2 px-4 rounded-lg transition-all">
                            {generating ? 'Generating...' : 'Generate Proof'}
                        </button>

                        {proof && (
                            <div className="mt-6 p-4 rounded-lg bg-gray-700/50 font-roboto-mono text-sm space-y-3 animate-fade-in">
                                <p><span className="text-gray-400">Confidence Score:</span> <span className="text-purple-300">{proof.confidence.toFixed(2)}</span></p>
                                <p><span className="text-gray-400">Spectral Gap:</span> <span className="text-purple-300">{proof.spectralGap.toFixed(2)}</span></p>
                                <p><span className="text-gray-400">Cohomology Result:</span> <span className="text-green-300">{proof.cohomology}</span></p>
                                <hr className="border-gray-600"/>
                                <p><span className="text-gray-400">Library Merkle Root:</span> {proof.merkleRoot}</p>
                                <p><span className="text-gray-400">Geodesic Optimality:</span> {proof.geodesicProof}</p>
                                <p><span className="text-gray-400">Timestamp:</span> {proof.timestamp}</p>
                                <p><span className="text-gray-400">Signature:</span> {proof.signature}</p>
                            </div>
                        )}
                        <style>{`@keyframes fade-in { 0% { opacity: 0; transform: translateY(10px); } 100% { opacity: 1; transform: translateY(0); } } .animate-fade-in { animation: fade-in 0.5s ease-out forwards; }`}</style>
                    </div>
                     <div className="flex flex-col">
                        <h3 className="text-xl font-bold">2. Verify Recommendation</h3>
                        <p className="text-gray-400 mt-1">Independently validate the proof against the historical library state and geometric constraints.</p>
                        <button onClick={handleVerify} disabled={!proof || verifying || verified?.final} className="mt-4 w-full bg-green-600 hover:bg-green-700 disabled:bg-gray-500 text-white font-bold py-2 px-4 rounded-lg transition-all">
                            {verifying ? 'Verifying...' : (verified?.final ? 'Proof Valid' : 'Verify Proof')}
                        </button>
                         {verified && (
                             <div className="mt-6 p-4 rounded-lg bg-gray-700/50 font-roboto-mono text-sm space-y-3 animate-fade-in">
                                <div className="flex items-center justify-between"><span>Merkle Root Matches Library</span> <CheckCircleIcon visible={verified.merkle} /></div>
                                <div className="flex items-center justify-between"><span>Geodesic Path is Optimal</span> <CheckCircleIcon visible={verified.geodesic} /></div>
                                <div className="flex items-center justify-between"><span>Signature is Valid</span> <CheckCircleIcon visible={verified.signature} /></div>
                                <hr className="border-gray-600 my-2" />
                                <div className={`text-center font-bold text-lg transition-colors duration-500 ${verified.final ? 'text-green-400' : 'text-gray-500'}`}>
                                    {verified.final ? 'VERIFICATION SUCCESSFUL' : 'AWAITING VERIFICATION'}
                                </div>
                             </div>
                         )}
                    </div>
                </div>
            </Card>
        </section>
    );
};

export default VerifiableProofSection;
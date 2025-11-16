
import React from 'react';
import Card from './common/Card';
import SectionTitle from './common/SectionTitle';

const ArchiveBoxIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
    </svg>
);

const ShieldCheckIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 inline-block mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    </svg>
);

const ArrowRight = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-500 hidden lg:block" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
  </svg>
);
const ArrowDown = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-500 lg:hidden mx-auto my-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 17l-4 4m0 0l-4-4m4 4V3" />
    </svg>
);


const CompressionEngineSection: React.FC = () => {
    return (
        <section>
            <SectionTitle
                icon={<ArchiveBoxIcon />}
                title="Compression with Topological Guarantees"
                subtitle="A lossless process that preserves the manifold's 'shape', ensuring no semantic information is lost, verified by cryptographic proofs."
            />
            <Card>
                <h3 className="text-2xl font-bold mb-6 text-center">The Compression Pipeline</h3>
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 items-center text-center font-roboto-mono text-sm">
                    <div className="p-4 bg-gray-700/50 rounded-lg">Raw Patterns<br/>(Neo4j)</div>
                    <ArrowRight /><ArrowDown/>
                    <div className="p-4 bg-gray-700/50 rounded-lg">Geometric<br/>Embedding</div>
                    <ArrowRight /><ArrowDown/>
                    <div className="p-4 bg-gray-700/50 rounded-lg">Topological<br/>Invariants</div>
                    <ArrowRight /><ArrowDown/>
                    <div className="p-4 bg-gray-700/50 rounded-lg">Arithmetic<br/>Coding</div>
                    <ArrowRight /><ArrowDown/>
                    <div className="p-4 bg-purple-700/50 rounded-lg text-purple-200">Compressed<br/>Store</div>
                </div>

                <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                    <div>
                        <h4 className="text-xl font-bold">15:1 Compression Ratio</h4>
                        <p className="text-gray-400 mt-2">The geometric context allows for far greater compression than traditional methods.</p>
                        <div className="mt-4 w-full bg-gray-700 rounded-full h-8">
                            <div className="bg-gradient-to-r from-purple-500 to-indigo-500 h-8 rounded-full" style={{ width: `${100/15}%` }}>
                                <span className="flex items-center justify-center h-full text-xs font-bold text-white">500KB</span>
                            </div>
                        </div>
                         <div className="w-full bg-red-900/30 rounded-full h-8 mt-2">
                             <span className="flex items-center justify-center h-full text-xs font-bold text-red-300">7.5MB (Original)</span>
                         </div>
                    </div>
                    <div>
                        <h4 className="text-xl font-bold">Cryptographic Guarantees</h4>
                        <p className="text-gray-400 mt-2">A Merkle Tree witness provides a cryptographic fingerprint of the compressed library, ensuring decompression is provably exact.</p>
                        <div className="mt-4 p-4 rounded-lg bg-gray-700/50 border border-green-500/50">
                            <p className="text-green-300 font-roboto-mono text-sm"><ShieldCheckIcon />Decompression Verified</p>
                            <p className="text-xs text-gray-400 mt-2">Merkle Witness: 0x3a7f...<br/>Topology Signature: Preserved</p>
                        </div>
                    </div>
                </div>
            </Card>
        </section>
    );
};

export default CompressionEngineSection;

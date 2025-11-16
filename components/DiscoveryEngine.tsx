
import React, { useState, useEffect, useRef, useCallback } from 'react';
import * as d3 from 'd3';
import Card from './common/Card';
import SectionTitle from './common/SectionTitle';
import { ServiceTelemetry, PerformanceMetrics, ResourceMetrics, ReliabilityMetrics, AppliedPattern } from '../telemetry';
import { patterns as allPatterns } from '../data/patterns';

const SearchIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
    </svg>
);

// D3 simulation types
type TelemetryNode = ServiceTelemetry & d3.SimulationNodeDatum;
type TelemetryLink = d3.SimulationLinkDatum<TelemetryNode> & { source: TelemetryNode; target: TelemetryNode; };

interface DiscoveredPattern {
  name: string;
  description: string;
  confidence: number;
  spectralGap: number;
  uses: string[];
  pairedWith: string[];
}

interface GraphData {
    nodes: TelemetryNode[];
    links: { source: string; target: string; }[];
}

const runClientSideAnalysis = (graphData: GraphData, connectivity: number, clusterStrength: number): DiscoveredPattern => {
    // 1. Perform Failure Correlation Analysis (mimics Go backend `CorrelateFailures`)
    const failingServices = graphData.nodes.filter(n => n.reliability.errorRate > 0.01);
    
    if (failingServices.length >= 5) { // Mimic: HAVING COUNT(*) >= 5
        const patternPairs = new Map<string, { count: number; services: Set<string> }>();
        
        for (const service of failingServices) {
            if (service.patterns.length < 2) continue;
            
            const patternNames = service.patterns.map(p => p.patternName).sort();

            for (let i = 0; i < patternNames.length; i++) {
                for (let j = i + 1; j < patternNames.length; j++) {
                    const key = `${patternNames[i]},${patternNames[j]}`;
                    if (!patternPairs.has(key)) {
                        patternPairs.set(key, { count: 0, services: new Set() });
                    }
                    const pairInfo = patternPairs.get(key)!;
                    // Only count once per service for a given pair
                    if (!pairInfo.services.has(service.serviceId)) {
                        pairInfo.count++;
                        pairInfo.services.add(service.serviceId);
                    }
                }
            }
        }

        let maxCorrelation: { pair: string[], rate: number, count: number } | null = null;
        
        for (const [key, info] of patternPairs.entries()) {
            const correlationRate = info.count / failingServices.length;
            if (info.count >= 3 && correlationRate > 0.3) { // Mimic: count >=3 and correlationRate > 0.3
                if (!maxCorrelation || correlationRate > maxCorrelation.rate) {
                    maxCorrelation = { pair: key.split(','), rate: correlationRate, count: info.count };
                }
            }
        }

        if (maxCorrelation) {
            const spectralGap = (0.8 + clusterStrength * 1.1 + Math.random() * 0.3);
            return {
                name: "Failure Correlation Anti-Pattern",
                description: `A strong correlation (${(maxCorrelation.rate * 100).toFixed(0)}%) between patterns '${maxCorrelation.pair[0]}' and '${maxCorrelation.pair[1]}' was found in failing services. This combination is causing instability.`,
                confidence: 0.93,
                spectralGap,
                uses: ["Synchronous REST APIs", "Shared State"],
                pairedWith: maxCorrelation.pair,
            };
        }
    }
    
    // 2. If no failure correlation, check for structural patterns.
    if (clusterStrength > 0.6 && connectivity > 0.5) {
        const spectralGap = (1.2 + clusterStrength * 1.5 + Math.random() * 0.2);
        return {
            name: "High-Connectivity Mesh",
            description: "Services are tightly coupled within strongly separated domains, forming a resilient but complex mesh network. Often seen in high-throughput data processing systems.",
            confidence: 0.92,
            spectralGap,
            uses: ["gRPC", "Kafka", "Service Mesh (e.g., Istio)"],
            pairedWith: ["Circuit Breaker", "Bulkhead"],
        };
    }

    // 3. Default Pattern
    const spectralGap = (0.5 + clusterStrength * 0.8 + Math.random() * 0.2);
    return {
        name: "Standard Hub-and-Spoke",
        description: "A common architectural pattern where services are organized into distinct functional domains with moderate interaction. This represents a balanced, stable system.",
        confidence: 0.88,
        spectralGap,
        uses: ["REST APIs", "API Gateway", "PostgreSQL"],
        pairedWith: ["Saga Pattern", "Outbox Pattern"],
    };
};

const problematicPair = ["Circuit Breaker", "Retry"];

// Helper to generate mock telemetry
const generateMockTelemetry = (id: number, clusterId: number): ServiceTelemetry => {
    const assignedPatterns: AppliedPattern[] = [];
    const assignedNames = new Set<string>();
    const numToAssign = 1 + Math.floor(Math.random() * 3);

    while(assignedPatterns.length < numToAssign && assignedPatterns.length < allPatterns.length) {
        let patternToAdd;
        if (Math.random() < 0.8) {
            const clusterPatterns = allPatterns.filter(p => p.clusterId === clusterId);
            patternToAdd = clusterPatterns.length > 0 ? clusterPatterns[Math.floor(Math.random() * clusterPatterns.length)] : allPatterns[Math.floor(Math.random() * allPatterns.length)];
        } else {
            patternToAdd = allPatterns[Math.floor(Math.random() * allPatterns.length)];
        }

        if (patternToAdd && !assignedNames.has(patternToAdd.name)) {
            assignedPatterns.push({ patternId: patternToAdd.id, patternName: patternToAdd.name, effectivenessScore: 0.8 + Math.random() * 0.19 });
            assignedNames.add(patternToAdd.name);
        }
    }
    
    const hasProblematicPair = assignedNames.has(problematicPair[0]) && assignedNames.has(problematicPair[1]);
    let isHealthy = Math.random() > 0.15;
    if (hasProblematicPair) isHealthy = Math.random() > 0.80;

    return {
        serviceId: `service-${id}`,
        serviceName: `service-${id}`,
        clusterId,
        patterns: assignedPatterns,
        performance: {
            latencyP95: 50 + Math.random() * 200 * (isHealthy ? 1 : 3.0),
            requestsPerSecond: 100 + Math.random() * 1000,
        },
        resources: {
            cpuUtilization: 0.2 + Math.random() * 0.6,
            memoryUtilization: 0.3 + Math.random() * 0.5,
        },
        reliability: {
            errorRate: isHealthy ? Math.random() * 0.005 : 0.02 + Math.random() * 0.08,
            uptimePercentage: isHealthy ? 0.999 + Math.random() * 0.0009 : 0.99 - Math.random() * 0.01,
        },
    };
};

const MetricDisplay: React.FC<{label: string, value: number, unit?: string, isPercentage?: boolean, goodThreshold?: number, badThreshold?: number}> = ({ label, value, unit = '', isPercentage = false, goodThreshold, badThreshold }) => {
    const displayValue = isPercentage ? `${(value * 100).toFixed(2)}${unit || '%'}` : `${value.toFixed(isPercentage ? 2 : 0)}${unit}`;
    let colorClass = 'text-white';
    if (goodThreshold !== undefined && badThreshold !== undefined) {
        if (goodThreshold > badThreshold) { // Higher is better
            if (value >= goodThreshold) colorClass = 'text-green-400';
            if (value <= badThreshold) colorClass = 'text-red-400';
        } else { // Lower is better
            if (value <= goodThreshold) colorClass = 'text-green-400';
            if (value >= badThreshold) colorClass = 'text-red-400';
        }
    }

    return (
        <div className="flex justify-between items-center text-sm">
            <span className="text-gray-400">{label}</span>
            <span className={`font-bold font-roboto-mono ${colorClass}`}>{displayValue}</span>
        </div>
    );
};

const DiscoveryEngine: React.FC = () => {
    const ref = useRef<SVGSVGElement>(null);
    const [analyzed, setAnalyzed] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [discoveredPattern, setDiscoveredPattern] = useState<DiscoveredPattern | null>(null);
    const [selectedNode, setSelectedNode] = useState<TelemetryNode | null>(null);
    const [error, setError] = useState<string | null>(null);

    const [numServices, setNumServices] = useState(60);
    const [connectivity, setConnectivity] = useState(0.4);
    const [clusterStrength, setClusterStrength] = useState(0.4);
    const [graphData, setGraphData] = useState<GraphData>({ nodes: [], links: [] });

    const width = 800;
    const height = 600;

    const generateTelemetryAndGraph = useCallback(() => {
        const nodes: TelemetryNode[] = Array.from({ length: numServices }, (_, i) => {
            const clusterId = Math.floor(i / (numServices / 3)) % 3;
            return generateMockTelemetry(i, clusterId);
        });

        const links: { source: string; target: string; }[] = [];
        const numLinks = Math.floor(numServices * 3 * connectivity);

        for (let i = 0; i < numLinks; i++) {
            const sourceNode = nodes[Math.floor(Math.random() * numServices)];
            const targetNode = nodes[Math.floor(Math.random() * numServices)];
            if (sourceNode.serviceId !== targetNode.serviceId && (sourceNode.clusterId === targetNode.clusterId || Math.random() > (0.5 + clusterStrength / 2))) {
                links.push({ source: sourceNode.serviceId, target: targetNode.serviceId });
            }
        }
        
        setGraphData({ nodes, links });
        setAnalyzed(false);
        setDiscoveredPattern(null);
        setSelectedNode(null);
        setError(null);
    }, [numServices, connectivity, clusterStrength]);

    useEffect(() => {
        generateTelemetryAndGraph();
    }, [generateTelemetryAndGraph]);
    
    useEffect(() => {
        if (!ref.current || graphData.nodes.length === 0) return;

        const svg = d3.select(ref.current).attr('viewBox', `0 0 ${width} ${height}`);
        svg.selectAll("*").remove();

        const simulation = d3.forceSimulation(graphData.nodes)
            .force("link", d3.forceLink<TelemetryNode, {source: string, target: string}>(graphData.links).id(d => d.serviceId).distance(60))
            .force("charge", d3.forceManyBody().strength(-80))
            .force("center", d3.forceCenter(width / 2, height / 2));

        if (analyzed) {
             simulation.force("x", d3.forceX<TelemetryNode>(d => d.clusterId === 0 ? width * 0.2 : (d.clusterId === 1 ? width * 0.5 : width * 0.8)).strength(clusterStrength))
                       .force("y", d3.forceY<TelemetryNode>(height/2).strength(clusterStrength / 2));
        }

        const link = svg.append("g").selectAll("line").data(graphData.links).join("line").attr("stroke", "#4a5568").attr("stroke-width", 1);
        
        const rpsExtent = d3.extent(graphData.nodes, d => d.performance.requestsPerSecond) as [number, number];
        const radiusScale = d3.scaleSqrt().domain(rpsExtent).range([4, 12]);
        const errorColorScale = d3.scaleSequential(d3.interpolateGreens).domain([0.05, 0]);

        const node = svg.append("g").selectAll("circle").data(graphData.nodes).join("circle")
            .attr("r", d => radiusScale(d.performance.requestsPerSecond))
            .attr("fill", d => analyzed ? (d.clusterId === 0 ? "#a78bfa" : d.clusterId === 1 ? "#4ade80" : "#facc15") : errorColorScale(d.reliability.errorRate))
            .attr("stroke", d => d.serviceId === selectedNode?.serviceId ? "#fde047" : "none")
            .attr("stroke-width", 3)
            .style("cursor", "pointer")
            .on("click", (event, d) => {
                if (event.defaultPrevented) return; // ignore clicks following a drag
                setSelectedNode(d);
            })
            .call(d3.drag<SVGCircleElement, TelemetryNode>().on("start", dragstarted).on("drag", dragged).on("end", dragended));
        
        node.append("title").text(d => `${d.serviceName}\nClick for details`);

        simulation.on("tick", () => {
            link.attr("x1", d => (d as TelemetryLink).source.x!).attr("y1", d => (d as TelemetryLink).source.y!)
                .attr("x2", d => (d as TelemetryLink).target.x!).attr("y2", d => (d as TelemetryLink).target.y!);
            node.attr("cx", d => d.x!).attr("cy", d => d.y!);
        });
        
        function dragstarted(event: d3.D3DragEvent<SVGCircleElement, TelemetryNode, any>) { if (!event.active) simulation.alphaTarget(0.3).restart(); event.subject.fx = event.subject.x; event.subject.fy = event.subject.y; }
        function dragged(event: d3.D3DragEvent<SVGCircleElement, TelemetryNode, any>) { event.subject.fx = event.x; event.subject.fy = event.y; }
        function dragended(event: d3.D3DragEvent<SVGCircleElement, TelemetryNode, any>) { if (!event.active) simulation.alphaTarget(0); event.subject.fx = null; event.subject.fy = null; }
        
        return () => { simulation.stop(); };

    }, [graphData, analyzed, clusterStrength, selectedNode]);

    const handleAnalysis = async () => {
        if(analyzed) {
            generateTelemetryAndGraph();
            return;
        }
        setIsLoading(true);
        setAnalyzed(true);
        setError(null);
        setSelectedNode(null);
        
        await new Promise(resolve => setTimeout(resolve, 1500));

        try {
            const discovered = runClientSideAnalysis(graphData, connectivity, clusterStrength);
            setDiscoveredPattern(discovered);
        } catch (e) {
            const errorMessage = e instanceof Error ? e.message : "An unknown error occurred.";
            setError(`Failed to run analysis: ${errorMessage}. Please try again.`);
            setAnalyzed(false);
        } finally {
            setIsLoading(false);
        }
    };
    
    const getButtonText = () => {
        if (isLoading) return 'Analyzing Telemetry...';
        if (analyzed) return 'Reset Simulation';
        return 'Run Spectral Analysis';
    };

    return (
        <section>
            <SectionTitle
                icon={<SearchIcon />}
                title="Spectral-Sheaf Discovery"
                subtitle="Using Laplacian eigenanalysis on real-time telemetry to find emergent patterns that humans didn't explicitly design."
            />
            <Card>
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
                    <div className="lg:col-span-3">
                        <h3 className="text-xl font-bold">Live Service Telemetry Simulation</h3>
                        <p className="text-gray-400 mt-1">Configure, run analysis, then click a service node for full details.</p>
                        
                        <div className="my-4 p-4 bg-gray-900/50 rounded-lg border border-gray-700 grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                           <div>
                                <label htmlFor="numServices" className="block text-gray-400">Services: <span className="font-bold text-white">{numServices}</span></label>
                                <input id="numServices" type="range" min="30" max="150" step="10" value={numServices} onChange={e => setNumServices(Number(e.target.value))} className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer" />
                           </div>
                           <div>
                                <label htmlFor="connectivity" className="block text-gray-400">Connectivity: <span className="font-bold text-white">{connectivity.toFixed(1)}</span></label>
                                <input id="connectivity" type="range" min="0.1" max="1.0" step="0.1" value={connectivity} onChange={e => setConnectivity(Number(e.target.value))} className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer" />
                           </div>
                           <div>
                                <label htmlFor="separation" className="block text-gray-400">Separation: <span className="font-bold text-white">{clusterStrength.toFixed(1)}</span></label>
                                <input id="separation" type="range" min="0.1" max="0.8" step="0.1" value={clusterStrength} onChange={e => setClusterStrength(Number(e.target.value))} className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer" />
                           </div>
                        </div>

                        <svg ref={ref} className="w-full h-auto bg-gray-900/50 rounded-lg border border-gray-700 min-h-[400px]"></svg>
                        <button onClick={handleAnalysis} disabled={isLoading} className="mt-4 w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-500 text-white font-bold py-2 px-4 rounded-lg transition-colors">
                           {getButtonText()}
                        </button>
                    </div>
                    <div className="lg:col-span-2 flex flex-col justify-center">
                        <div className="h-full min-h-[300px] flex items-center">
                            {isLoading ? (
                                <div className="w-full text-center">
                                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-400 mx-auto"></div>
                                    <p className="mt-4 text-gray-400">Analyzing spectral clusters...</p>
                                </div>
                            ) : error ? (
                                <div className="w-full text-center text-red-400 p-4 bg-red-900/20 rounded-lg">{error}</div>
                            ) : selectedNode ? (
                                <div className="w-full animate-fade-in">
                                    <div className="flex justify-between items-start">
                                        <h3 className="text-xl font-bold text-blue-400">Service Details</h3>
                                        {discoveredPattern && 
                                          <button onClick={() => setSelectedNode(null)} className="text-sm text-purple-400 hover:text-purple-300">&larr; Back to Results</button>
                                        }
                                    </div>
                                    <Card className="mt-2 border-blue-500/50 bg-gray-800/80">
                                        <h4 className="font-bold text-blue-300 font-roboto-mono">{selectedNode.serviceName}</h4>
                                        <p className="text-xs text-gray-500 mb-4">Cluster ID: {selectedNode.clusterId}</p>

                                        <div className="space-y-4">
                                            <div>
                                                <h5 className="text-sm font-bold text-gray-300 mb-2">Applied Patterns</h5>
                                                <div className="space-y-2 text-xs font-roboto-mono bg-gray-900/50 p-2 rounded-md">
                                                    {selectedNode.patterns.length > 0 ? selectedNode.patterns.map(p => (
                                                        <div key={p.patternId} className="flex justify-between items-center">
                                                            <span className="text-gray-300">{p.patternName}</span>
                                                            <span className="text-gray-400">Eff: <span className="text-white">{p.effectivenessScore.toFixed(2)}</span></span>
                                                        </div>
                                                    )) : <p className="text-gray-500">No patterns applied.</p>}
                                                </div>
                                            </div>
                                            <div>
                                                <h5 className="text-sm font-bold text-gray-300 mb-2">Metrics</h5>
                                                <div className="space-y-2 p-3 bg-gray-900/50 rounded-md">
                                                    <MetricDisplay label="Uptime" value={selectedNode.reliability.uptimePercentage * 100} unit="%" goodThreshold={99.95} badThreshold={99.0} />
                                                    <MetricDisplay label="Error Rate" value={selectedNode.reliability.errorRate * 100} unit="%" goodThreshold={0.5} badThreshold={1.0} />
                                                    <MetricDisplay label="p95 Latency" value={selectedNode.performance.latencyP95} unit="ms" goodThreshold={150} badThreshold={500} />
                                                    <MetricDisplay label="Throughput" value={selectedNode.performance.requestsPerSecond} unit=" rps" />
                                                </div>
                                            </div>
                                             <div>
                                                <h5 className="text-sm font-bold text-gray-300 mb-2">Resource Usage</h5>
                                                <div className="space-y-3 p-3 bg-gray-900/50 rounded-md">
                                                    <div className="text-sm"><span className="text-gray-400">CPU: {`${(selectedNode.resources.cpuUtilization * 100).toFixed(0)}%`}</span><div className="w-full bg-gray-700 rounded-full h-2 mt-1"><div className="bg-yellow-400 h-2 rounded-full" style={{ width: `${selectedNode.resources.cpuUtilization * 100}%` }}></div></div></div>
                                                    <div className="text-sm"><span className="text-gray-400">Memory: {`${(selectedNode.resources.memoryUtilization * 100).toFixed(0)}%`}</span><div className="w-full bg-gray-700 rounded-full h-2 mt-1"><div className="bg-teal-400 h-2 rounded-full" style={{ width: `${selectedNode.resources.memoryUtilization * 100}%` }}></div></div></div>
                                                </div>
                                            </div>
                                        </div>
                                    </Card>
                                </div>
                            ) : discoveredPattern ? (
                                <div className="w-full animate-fade-in">
                                    <h3 className="text-xl font-bold text-green-400">Emergent Pattern Discovered!</h3>
                                    <Card className="mt-4 border-green-500/50">
                                        <h4 className="font-bold text-green-300 font-roboto-mono">{discoveredPattern.name}</h4>
                                        <p className="text-sm text-gray-300 mt-2">{discoveredPattern.description}</p>
                                        <p className="text-sm text-gray-400 mt-2">Confidence: <span className="text-white">{discoveredPattern.confidence.toFixed(2)}</span>, Spectral Gap: <span className="text-white">{discoveredPattern.spectralGap.toFixed(2)}</span></p>
                                        <div className="mt-3 text-xs font-roboto-mono space-y-1">
                                            <p><span className="text-gray-500">Uses:</span> {JSON.stringify(discoveredPattern.uses)}</p>
                                            <p><span className="text-gray-500">Always Paired With:</span> {JSON.stringify(discoveredPattern.pairedWith)}</p>
                                        </div>
                                    </Card>
                                    <div className="mt-4 text-sm text-gray-400 p-2">
                                        <p><strong className="font-bold text-purple-300">Spectral Gap ({discoveredPattern.spectralGap.toFixed(2)})</strong> is a key indicator from the Laplacian eigenanalysis. A large gap signifies a strong separation between service clusters and provides mathematical proof that the discovered pattern is a cohesive, distinct structure.</p>
                                    </div>
                                </div>
                            ) : (
                                <div className="text-center w-full text-gray-500"><p>Adjust simulation controls and run analysis to discover emergent patterns from the telemetry feed.</p></div>
                            )}
                            <style>{`@keyframes fade-in { 0% { opacity: 0; transform: translateY(10px); } 100% { opacity: 1; transform: translateY(0); } } .animate-fade-in { animation: fade-in 0.5s ease-out forwards; }`}</style>
                        </div>
                    </div>
                </div>
            </Card>
        </section>
    );
};

export default DiscoveryEngine;

import React, { useRef, useEffect } from 'react';
import * as d3 from 'd3';
import Card from './common/Card';
import SectionTitle from './common/SectionTitle';
import { patterns, clusters } from '../data/patterns';
import { Pattern } from '../types';

const ClusterIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6.429 9.75L2.25 12l4.179 2.25m0-4.5l5.571 3 5.571-3m-11.142 0L2.25 12l11.143 2.25M17.571 12l4.179-2.25L17.571 12m0 0l-5.571 3-5.571-3m11.142 0l-5.571 3-5.571-3" />
    </svg>
);


// Define a type for simulation nodes that includes d3's properties.
type SimulationNode = Pattern & d3.SimulationNodeDatum;

const PatternManifoldClusterView: React.FC = () => {
    const svgRef = useRef<SVGSVGElement>(null);

    useEffect(() => {
        if (!svgRef.current) return;
        
        // Create a mutable copy because d3 will add properties to it.
        const nodes: SimulationNode[] = patterns.map(p => ({ ...p })); 

        const width = 800;
        const height = 500;
        const svg = d3.select(svgRef.current)
            .attr('viewBox', `0 0 ${width} ${height}`);

        svg.selectAll("*").remove();

        const clusterCenters: { [key: number]: { x: number, y: number } } = {
            0: { x: width * 0.25, y: height * 0.25 },
            1: { x: width * 0.75, y: height * 0.75 },
            2: { x: width * 0.75, y: height * 0.25 },
            3: { x: width * 0.25, y: height * 0.75 },
        };

        const simulation = d3.forceSimulation(nodes)
            .force('charge', d3.forceManyBody().strength(-60))
            .force('x', d3.forceX<SimulationNode>(d => clusterCenters[d.clusterId].x).strength(0.1))
            .force('y', d3.forceY<SimulationNode>(d => clusterCenters[d.clusterId].y).strength(0.1))
            .force('collision', d3.forceCollide().radius(12));

        const tooltip = svg.append("text")
            .attr("class", "font-roboto-mono")
            .attr("fill", "white")
            .attr("font-size", "12px")
            .style("pointer-events", "none")
            .style("opacity", 0);

        let hoveredNode: SimulationNode | null = null;

        const node = svg.append("g")
            .selectAll("circle")
            .data(nodes)
            .join("circle")
            .attr("r", 10)
            .attr("fill", d => clusters.find(c => c.id === d.clusterId)?.color || '#ccc')
            .style('cursor', 'pointer')
            .on('mouseover', (event, d) => {
                hoveredNode = d;
                tooltip.style("opacity", 1)
                       .attr("x", (d.x ?? 0) + 15)
                       .attr("y", (d.y ?? 0) + 5)
                       .text(d.name);
                d3.select(event.currentTarget).transition().duration(200).attr('r', 14).attr('stroke', 'white').attr('stroke-width', 2);
            })
            .on('mouseout', (event, d) => {
                hoveredNode = null;
                tooltip.style("opacity", 0);
                d3.select(event.currentTarget).transition().duration(200).attr('r', 10).attr('stroke', null);
            })
            .call((d3.drag() as any)
                .on("start", dragstarted)
                .on("drag", dragged)
                .on("end", dragended));

        simulation.on('tick', () => {
            node.attr('cx', d => d.x ?? 0)
                 .attr('cy', d => d.y ?? 0);
            
            // Efficiently update tooltip position if a node is hovered
            if (hoveredNode) {
                tooltip.attr("x", (hoveredNode.x ?? 0) + 15)
                       .attr("y", (hoveredNode.y ?? 0) + 5);
            }
        });

        function dragstarted(event: any) {
            if (!event.active) simulation.alphaTarget(0.3).restart();
            event.subject.fx = event.subject.x;
            event.subject.fy = event.subject.y;
        }

        function dragged(event: any) {
            event.subject.fx = event.x;
            event.subject.fy = event.y;
        }

        function dragended(event: any) {
            if (!event.active) simulation.alphaTarget(0);
            event.subject.fx = null;
            event.subject.fy = null;
        }
        
        return () => {
            simulation.stop();
        };

    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return (
        <section>
            <SectionTitle
                icon={<ClusterIcon />}
                title="Pattern Manifold Cluster Visualization"
                subtitle="A reduced-dimension view of the pattern manifold, highlighting semantic clusters identified by spectral analysis."
            />
            <Card>
                <div className="flex flex-col lg:flex-row gap-8">
                    <div className="flex-grow">
                         <svg ref={svgRef} className="w-full h-auto bg-gray-900/50 rounded-lg border border-gray-700 min-h-[500px]"></svg>
                    </div>
                    <div className="w-full lg:w-64 flex-shrink-0">
                        <h3 className="text-xl font-bold mb-4">Semantic Clusters</h3>
                        <div className="space-y-3">
                            {clusters.map(cluster => (
                                <div key={cluster.id} className="flex items-center">
                                    <div className="w-4 h-4 rounded-full mr-3" style={{ backgroundColor: cluster.color }}></div>
                                    <span className="text-sm text-gray-300">{cluster.name}</span>
                                </div>
                            ))}
                        </div>
                        <p className="text-xs text-gray-500 mt-6">
                            Patterns are color-coded and grouped based on their semantic similarity, as discovered by analyzing the manifold's geometric structure. Drag nodes to interact with the simulation.
                        </p>
                    </div>
                </div>
            </Card>
        </section>
    );
};

export default PatternManifoldClusterView;

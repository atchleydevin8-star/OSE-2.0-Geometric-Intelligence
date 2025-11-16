import { Pattern, Cluster } from '../types';

export const clusters: Cluster[] = [
  { id: 0, name: 'Data Flow & Consistency', color: '#a78bfa' }, // purple
  { id: 1, name: 'Resilience & Fault Tolerance', color: '#f87171' }, // red
  { id: 2, name: 'API & Gateway Patterns', color: '#60a5fa' }, // blue
  { id: 3, name: 'Deployment & Orchestration', color: '#4ade80' }, // green
];


export const patterns: Pattern[] = [
  // Cluster 0: Data Flow & Consistency
  {
    id: 'pattern-045',
    name: 'Event Sourcing',
    manifold_coords: [200, 250, 20],
    description: 'High complexity, eventual consistency, excellent throughput scaling.',
    clusterId: 0,
  },
  {
    id: 'pattern-067',
    name: 'CQRS',
    manifold_coords: [230, 220, 30],
    description: 'Similar complexity to Event Sourcing, better read latency.',
    clusterId: 0,
  },
  {
    id: 'pattern-015',
    name: 'Saga',
    manifold_coords: [180, 200, -10],
    description: 'Manages distributed transactions, often used with Event Sourcing.',
    clusterId: 0,
  },
  {
    id: 'pattern-130',
    name: 'Outbox Pattern',
    manifold_coords: [250, 280, 50],
    description: 'Ensures reliable messaging for microservices.',
    clusterId: 0,
  },
   {
    id: 'pattern-033',
    name: 'Idempotent Consumer',
    manifold_coords: [280, 180, -20],
    description: 'Ensures messages can be processed multiple times without adverse effects.',
    clusterId: 0,
  },

  // Cluster 1: Resilience & Fault Tolerance
  {
    id: 'pattern-021',
    name: 'Circuit Breaker',
    manifold_coords: [550, 450, -50],
    description: 'Resilience pattern, prevents repeated calls to a failing service.',
    clusterId: 1,
  },
  {
    id: 'pattern-112',
    name: 'Bulkhead',
    manifold_coords: [600, 400, -30],
    description: 'Isolates elements of an application into pools to prevent cascading failures.',
    clusterId: 1,
  },
  {
    id: 'pattern-007',
    name: 'Retry',
    manifold_coords: [580, 480, -60],
    description: 'A simple resilience pattern, often a component of Circuit Breaker.',
    clusterId: 1,
  },
   {
    id: 'pattern-101',
    name: 'Timeout',
    manifold_coords: [500, 480, -40],
    description: 'Prevents long-running calls from blocking resources.',
    clusterId: 1,
  },

  // Cluster 2: API & Gateway Patterns
  {
    id: 'pattern-099',
    name: 'API Gateway',
    manifold_coords: [400, 150, 80],
    description: 'Single entry point for client requests, routes to microservices.',
    clusterId: 2,
  },
  {
    id: 'pattern-105',
    name: 'BFF (Backend for Frontend)',
    manifold_coords: [450, 120, 90],
    description: 'Custom API tailored for a specific client application.',
    clusterId: 2,
  },
  {
    id: 'pattern-088',
    name: 'Strangler Fig',
    manifold_coords: [350, 100, 70],
    description: 'Incrementally replaces a legacy system with a new one.',
    clusterId: 2,
  },

  // Cluster 3: Deployment & Orchestration
  {
    id: 'pattern-121',
    name: 'Sidecar',
    manifold_coords: [100, 400, -15],
    description: 'Deploys helper components alongside the main application container.',
    clusterId: 3,
  },
  {
    id: 'pattern-125',
    name: 'Service Mesh',
    manifold_coords: [150, 450, 5],
    description: 'Manages service-to-service communication with features like load balancing and security.',
    clusterId: 3,
  },
   {
    id: 'pattern-140',
    name: 'Blue-Green Deployment',
    manifold_coords: [80, 350, -25],
    description: 'Reduces downtime by running two identical production environments.',
    clusterId: 3,
  },
];

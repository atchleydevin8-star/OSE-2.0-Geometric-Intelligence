// OSE 2.0 Telemetry Data Models
// Based on internal/telemetry/models.go

/**
 * Represents a single pattern being used by a service.
 */
export interface AppliedPattern {
  patternId: string;
  patternName: string;
  effectivenessScore: number; // 0-1
}

/**
 * Performance metrics for a service over a reporting period.
 */
export interface PerformanceMetrics {
  latencyP95: number; // in milliseconds
  requestsPerSecond: number;
}

/**
 * Resource utilization metrics for a service.
 */
export interface ResourceMetrics {
  cpuUtilization: number; // 0-1
  memoryUtilization: number; // 0-1
}

/**
 * Reliability metrics for a service.
 */
export interface ReliabilityMetrics {
  errorRate: number; // 0-1
  uptimePercentage: number; // 0-1, e.g., 0.9995
}

/**
 * Represents a full telemetry snapshot from a single deployed service.
 */
export interface ServiceTelemetry {
  // Identity
  serviceId: string;
  serviceName: string;
  
  // Applied Patterns
  patterns: AppliedPattern[];
  
  // Metrics
  performance: PerformanceMetrics;
  resources: ResourceMetrics;
  reliability: ReliabilityMetrics;

  // For visualization
  clusterId: number;
}

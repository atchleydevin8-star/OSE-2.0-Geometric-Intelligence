
export interface Pattern {
  id: string;
  name: string;
  manifold_coords: [number, number, number]; // Using 3D for visualization
  description: string;
  clusterId: number;
}

export interface Cluster {
  id: number;
  name: string;
  color: string;
}

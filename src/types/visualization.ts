export interface Point2D {
  x: number;
  y: number;
}

export interface LabeledPoint extends Point2D {
  label: 0 | 1;
}

export interface ClusterablePoint extends Point2D {
  id: number;
  cluster: number | null;
}

export interface Centroid extends Point2D {
  id: number;
  color: string;
}

export type PointStatus = 'UNVISITED' | 'VISITED' | 'NOISE' | 'CLUSTERED';
export type PointType = 'CORE' | 'BORDER' | 'NOISE' | 'NONE';

export interface DBSCANPointState {
  status: PointStatus;
  clusterId: number | null;
  type: PointType;
}

export interface ChartDimensions {
  width: number;
  height: number;
  padding: number;
}

export interface ScaleConfig {
  minX: number;
  maxX: number;
  minY: number;
  maxY: number;
}

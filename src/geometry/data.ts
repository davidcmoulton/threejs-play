import { type SupportedGeometry } from './supported';

type Box = {
  width: number;
  height: number;
  depth: number;
  widthSegments: number;
  heightSegments: number;
  depthSegments: number;
};

type Capsule = {
  radius: number;
  height: number;
  capSegments: number;
  radialSegments: number;
  heightSegments: number;
};

type Circle = {
  radius: number;
  segments: number;
  thetaStart: number;
  thetaLength: number;
};

type Cone = {
  radius: number;
  height: number;
  radialSegments: number;
  heightSegments: number;
  openEnded: boolean;
  thetaStart: number;
  thetaLength: number;
};

type Cylinder = {
  radiusTop: number;
  radiusBottom: number;
  height: number;
  radialSegments: number;
  heightSegments: number;
  openEnded: boolean;
  thetaStart: number;
  thetaLength: number;
};

type Dodecahedron = {
  radius: number;
  detail: number;
};

type Icosahedron = {
  radius: number;
  detail: number;
};

type Octahedron = {
  radius: number;
  detail: number;
};

type Plane = {
  width: number;
  height: number;
  widthSegments: number;
  heightSegments: number;
  davids: boolean;
};

type Ring = {
  innerRadius: number;
  outerRadius: number;
  thetaSegments: number;
  phiSegments: number;
  thetaStart: number;
  thetaLength: number;
};

type Data = {
  default: SupportedGeometry;
  box: Box;
  capsule: Capsule;
  circle: Circle;
  cone: Cone;
  cylinder: Cylinder;
  dodecahedron: Dodecahedron;
  icosahedron: Icosahedron;
  octahedron: Octahedron;
  plane: Plane;
  ring: Ring;
};

export const data: Data = {
  default: 'cone',
  box: {
    width: 1,
    height: 1,
    depth: 1,
    widthSegments: 2,
    heightSegments: 2,
    depthSegments: 2,
  },
  capsule: {
    radius: 1,
    height: 1,
    capSegments: 4,
    radialSegments: 8,
    heightSegments: 1,
  },
  circle: {
    radius: 0.5,
    segments: 32,
    thetaStart: 0,
    thetaLength: Math.PI * 2,
  },
  cone: {
    radius: 0.5,
    height: 1,
    radialSegments: 32,
    heightSegments: 1,
    openEnded: false,
    thetaStart: 0,
    thetaLength: Math.PI * 2,
  },
  cylinder: {
    radiusTop: 1,
    radiusBottom: 1,
    height: 2,
    radialSegments: 8,
    heightSegments: 1,
    openEnded: false,
    thetaStart: 0,
    thetaLength: Math.PI * 2,
  },
  dodecahedron: {
    radius: 0.5,
    detail: 0,
  },
  icosahedron: {
    radius: 0.5,
    detail: 0,
  },
  octahedron: {
    radius: 0.5,
    detail: 0,
  },
  plane: {
    height: 1,
    width: 1,
    heightSegments: 1,
    widthSegments: 1,
    davids: false,
  },
  ring: {
    innerRadius: 1,
    outerRadius: 2,
    thetaSegments: 32,
    phiSegments: 1,
    thetaStart: 0,
    thetaLength: Math.PI * 2,
  },
};

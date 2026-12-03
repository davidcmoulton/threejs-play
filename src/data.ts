export type Sizes = {
  width: number;
  height: number;
};

type Box = {
  width: number;
  height: number;
  depth: number;
  subdivisions: {
    x: number;
    y: number;
    z: number;
  };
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
};

type Ring = {
  innerRadius: number;
  outerRadius: number;
  thetaSegments: number;
  phiSegments: number;
  thetaStart: number;
  thetaLength: number;
};

export type SceneData = {
  sizes: Sizes;
  colours: {
    cube: string;
  };
  geometry: {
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
};

export const sceneData: SceneData = {
  sizes: {
    width: window.innerWidth,
    height: window.innerHeight,
  },
  colours: {
    cube: '#54ff44',
  },
  geometry: {
    box: {
      width: 1,
      height: 1,
      depth: 1,
      subdivisions: {
        x: 2,
        y: 2,
        z: 2,
      },
    },
    capsule: {
      radius: 1,
      height: 1,
      capSegments: 4,
      radialSegments: 8,
      heightSegments: 1,
    },
    circle: {
      radius: 1,
      segments: 32,
      thetaStart: 0,
      thetaLength: Math.PI * 2,
    },
    cone: {
      radius: 1,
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
      height: 1,
      radialSegments: 32,
      heightSegments: 1,
      openEnded: false,
      thetaStart: 0,
      thetaLength: Math.PI * 2,
    },
    dodecahedron: {
      radius: 1,
      detail: 0,
    },
    icosahedron: {
      radius: 1,
      detail: 0,
    },
    octahedron: {
      radius: 1,
      detail: 0,
    },
    plane: {
      height: 1,
      width: 1,
      heightSegments: 1,
      widthSegments: 1,
    },
    ring: {
      innerRadius: 0.5,
      outerRadius: 1,
      thetaSegments: 32,
      phiSegments: 1,
      thetaStart: 0,
      thetaLength: Math.PI * 2,
    },
  },
};

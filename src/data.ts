import { type Sizes } from "./stage"

type Box = {
  width: number,
  height: number,
  depth: number,
  subdivisions: {
    x: number,
    y: number,
    z: number,
  },
};

type Capsule = {
  radius: number,
  height: number,
  capSegments: number,
  radialSegments: number,
  heightSegments: number,
};

export type SceneData = {
  sizes: Sizes,
  colours: {
    cube: string,
  },
  geometry: {
    box: Box,
    capsule: Capsule,
  },
};

export const sceneData: SceneData = {
  sizes: {
    width: window.innerWidth,
    height: window.innerHeight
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
    }
  },
}
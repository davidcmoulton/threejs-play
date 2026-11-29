import { type Sizes } from "./stage"

export type SceneData = {
  sizes: Sizes,
  colours: {
    cube: string,
  },
  subdivisions: {
    x: number,
    y: number,
    z: number,
  }
}

export const sceneData: SceneData = {
  sizes: {
    width: window.innerWidth,
    height: window.innerHeight
  },
  colours: {
    cube: '#54ff44',
  },
  subdivisions: {
    x: 2,
    y: 2,
    z: 2,
  }

}
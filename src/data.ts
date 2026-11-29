import { type Sizes } from "./stage"

export type SceneData = {
  sizes: Sizes,
  colours: {
    cube: string,
  }
}

export const sceneData: SceneData = {
  sizes: {
    width: window.innerWidth,
    height: window.innerHeight
  },
  colours: {
    cube: '#54ff44',
  }
}
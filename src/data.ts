export type SceneData = {
  sizes: {
    width: number,
    height: number,
  },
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
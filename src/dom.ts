import { SceneData } from "./data";

export const createCanvas = (sizes: SceneData['sizes']): HTMLCanvasElement => {
  const body = document.querySelector('body');
  if (body === null) {
    throw new Error ('Can\'t create the canvas');
  }

  const canvas = document.createElement('canvas');
  canvas.width = sizes.width;
  canvas.height = sizes.height;
  document.querySelector('body')?.appendChild(canvas);
  return canvas;
}
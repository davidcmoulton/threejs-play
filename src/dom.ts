import { SceneData } from "./data";

const createCanvas = (sizes: SceneData['sizes']): HTMLCanvasElement => {
  const canvas = document.createElement('canvas');
  canvas.width = sizes.width;
  canvas.height = sizes.height;
  return canvas;
}

export const buildDom = (sizes: SceneData['sizes']) => {
  const body = document.querySelector('body');
  if (body === null) {
    throw new Error ('Can\'t create the canvas');
  }

  const canvas = createCanvas(sizes);
  const wrapper = document.createElement('div');
  wrapper.classList.add('wrapper');
  wrapper.appendChild(canvas);
  body.appendChild(wrapper);

  return { 
    canvas,
    wrapper
  };
};

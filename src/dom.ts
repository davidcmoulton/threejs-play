export const buildDom = () => {
  const body = document.querySelector('body');
  if (body === null) {
    throw new Error("Can't create the canvas");
  }

  const canvas = document.createElement('canvas');
  const wrapper = document.createElement('div');
  wrapper.classList.add('wrapper');
  wrapper.appendChild(canvas);
  body.appendChild(wrapper);

  return {
    canvas,
    wrapper,
  };
};

import { expect } from '@brightspace-ui/testing';
import { deepCloneBasic } from '../../src/snapdom/clone.js';

describe('cloning a canvas', function () {
  it('keeps the CSS size and all pixels of a high-DPI canvas', function () {
    const canvas = document.createElement('canvas');
    canvas.width = 400;
    canvas.height = 200;
    canvas.style.width = '200px';
    canvas.style.height = '100px';
    canvas.getContext('2d').fillRect(399, 199, 1, 1);

    const copy = deepCloneBasic(canvas);
    document.body.appendChild(copy);
    try {
      expect(copy.getBoundingClientRect().width).to.equal(200);
      expect(copy.getBoundingClientRect().height).to.equal(100);
      expect(copy.width).to.equal(400);
      expect(copy.height).to.equal(200);
      expect(copy.getContext('2d').getImageData(399, 199, 1, 1).data[3]).to.equal(255);
    } finally {
      copy.remove();
    }
  });

  it('lets a responsive canvas resize with the cloned container', function () {
    const source = document.createElement('div');
    source.innerHTML = '<canvas width="600" height="200" style="width: 100%"></canvas>';
    const copy = deepCloneBasic(source);
    copy.style.width = '240px';
    document.body.appendChild(copy);
    try {
      const rect = copy.firstElementChild.getBoundingClientRect();
      expect(rect.width).to.equal(240);
      expect(rect.height).to.equal(80);
    } finally {
      copy.remove();
    }
  });

  it('can clone an empty canvas', function () {
    const canvas = document.createElement('canvas');
    canvas.width = 0;
    expect(deepCloneBasic(canvas).width).to.equal(0);
  });
});

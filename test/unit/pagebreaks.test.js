import { expect } from '@brightspace-ui/testing';
import html2pdf from '../../src/index.js';

describe('page breaks', function () {
  // A one-inch page is 96 CSS pixels high.
  async function nextTop(source) {
    const container = await html2pdf().set({jsPDF: {unit: 'in', format: [1, 1]}})
      .from(source).toContainer().get('container');
    try {
      const top = container.querySelector('.next').getBoundingClientRect().top;
      return top - container.getBoundingClientRect().top;
    } finally {
      container.parentNode.remove();
    }
  }

  [[95, 96], [96, 96], [97, 192]].forEach(function ([height, expected]) {
    it('places the next section after a legacy break at ' + height + 'px', async function () {
      const source = '<div style="height:' + height + 'px"></div>' +
        '<div class="html2pdf__page-break"></div><div class="next"></div>';
      expect(await nextTop(source)).to.equal(expected);
    });
  });

  it('does not break before a section already at the top of a page', async function () {
    const source = '<div style="height:96px"></div>' +
      '<div class="next" style="break-before:page"></div>';
    expect(await nextTop(source)).to.equal(96);
  });

  [84, 96].forEach(function (height) {
    it('breaks after a ' + height + 'px section moved by break-before', async function () {
      const source = '<div style="height:12px"></div>' +
        '<div style="height:' + height + 'px;break-before:page;break-after:page"></div>' +
        '<div class="next"></div>';
      expect(await nextTop(source)).to.equal(192);
    });
  });
});

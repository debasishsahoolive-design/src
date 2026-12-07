import {mathjax} from 'mathjax-full/js/mathjax.js';
import {TeX} from 'mathjax-full/js/input/tex.js';
import {SVG} from 'mathjax-full/js/output/svg.js';
import {liteAdaptor} from 'mathjax-full/js/adaptors/liteAdaptor.js';
import {RegisterHTMLHandler} from 'mathjax-full/js/handlers/html.js';
import 'mathjax-full/js/input/tex/ams/AmsConfiguration.js';
import 'mathjax-full/js/input/tex/newcommand/NewcommandConfiguration.js';
import 'mathjax-full/js/input/tex/boldsymbol/BoldsymbolConfiguration.js';

const adaptor = liteAdaptor({fontSize: 14});
RegisterHTMLHandler(adaptor);
const tex = new TeX({packages: ['base', 'ams', 'newcommand', 'boldsymbol']});
const svg = new SVG({fontCache: 'none'});
const doc = mathjax.document('', {InputJax: tex, OutputJax: svg});

export function render(formula, display) {
  const node = doc.convert(formula, {display, em: 14, ex: 7, containerWidth: 710});
  const graphic = adaptor.tags(node, 'svg')[0];
  if (!graphic || adaptor.tags(graphic, 'g').some(g => adaptor.getAttribute(g, 'data-mml-node') === 'merror')) {
    throw new Error('MathJax could not typeset this expression.');
  }
  const width = parseFloat(adaptor.getAttribute(graphic, 'width')) * 7;
  const height = parseFloat(adaptor.getAttribute(graphic, 'height')) * 7;
  if (!(width > 0 && height > 0)) throw new Error('MathJax returned an invalid equation size.');
  const alignment = /vertical-align:\s*(-?[\d.]+)ex/.exec(adaptor.getAttribute(graphic, 'style') || '');
  adaptor.setAttribute(graphic, 'width', width + 'px');
  adaptor.setAttribute(graphic, 'height', height + 'px');
  adaptor.setAttribute(graphic, 'color', '#172033');
  return {svg: adaptor.outerHTML(graphic), width, height, baseline: alignment ? Number(alignment[1]) * 7 : 0};
}

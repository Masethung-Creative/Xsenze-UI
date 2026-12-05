// Optional data pack: a data grid for thousands of rows, lists and boards to put in order by drag or keyboard, a Gantt
// chart, an org chart, a path diagram and a radial map. CSS: dist/xsenze-data.css. Browser: load dist/xsenze-data.min.js after dist/xsenze.min.js.
// Bundlers: import Xsenze from 'xsenze-ui'; import data from 'xsenze-ui/data'; Xsenze.use(data);
import { initGrids } from './grid.js';
import { initSortables } from './sortable.js';
import { initGantts } from './gantt.js';
import { initOrgs } from './orgchart.js';
import { initPaths } from './path.js';
import { initRadials } from './radial.js';

const plugin = {
  name: 'data',
  init(root, helpers) {
    initGrids(root, helpers);
    initSortables(root, helpers);
    initGantts(root, helpers);
    initOrgs(root, helpers);
    initPaths(root);
    initRadials(root);
  },
};

export default plugin;
export { plugin as data };

if (typeof window !== 'undefined') {
  if (window.Xsenze && typeof window.Xsenze.use === 'function') window.Xsenze.use(plugin);
  else (window.XsenzePlugins = window.XsenzePlugins || []).push(plugin);
}

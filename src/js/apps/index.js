// Optional app pieces: chat and AI parts (reasoning, tool steps, citations, approvals), quizzes, the lesson player and attendance grid, swipe actions and
// pull to refresh, the calendar month view, the tree view and the rich text editor. The last three moved here from the main script in 0.15.0 to keep it small; pages that use them load this file.
// Browser: load dist/xsenze-apps.min.js after dist/xsenze.min.js.
// Bundlers: import Xsenze from 'xsenze-ui'; import apps from 'xsenze-ui/apps'; Xsenze.use(apps);
import { initChats } from './chat.js';
import { initAi } from './ai.js';
import { initQuizzes } from './quiz.js';
import { initCalendars } from '../calendar.js';
import { initTrees } from '../tree.js';
import { initEditors } from './editor.js';
import { initLearning } from './learning.js';
import { initTouch } from './touch.js';

const plugin = {
  name: 'apps',
  init(root, helpers) {
    initChats(root, helpers);
    initAi(root, helpers);
    initQuizzes(root, helpers);
    initCalendars(root, helpers);
    initTrees(root, helpers);
    initEditors(root, helpers);
    initLearning(root, helpers);
    initTouch(root, helpers);
  },
};

export default plugin;
export { plugin as apps };

if (typeof window !== 'undefined') {
  if (window.Xsenze && typeof window.Xsenze.use === 'function') window.Xsenze.use(plugin);
  else (window.XsenzePlugins = window.XsenzePlugins || []).push(plugin);
}

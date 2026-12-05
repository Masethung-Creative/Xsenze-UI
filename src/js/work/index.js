// Optional work pack: the parts of work software. A task panel with sub-tasks, history and comments; totals that
// keep up with a backlog or sprint (and warn past a capacity); goals with key results and check-ins; a timesheet,
// a time tracker, a permissions grid and an approval chain; mentions, an activity log, votes and presence. The backlog and
// roadmap themselves are the data pack's lists in order. CSS: dist/xsenze-work.css.
// Browser: load dist/xsenze-work.min.js after dist/xsenze.min.js.
// Bundlers: import Xsenze from 'xsenze-ui'; import work from 'xsenze-ui/work'; Xsenze.use(work);
import { initSums } from './sum.js';
import { initTasks } from './task.js';
import { initOkrs } from './okr.js';
import { initTimesheets } from './timesheet.js';
import { initTrackers } from './tracker.js';
import { initPermissions } from './permissions.js';
import { initChains } from './chain.js';
import { initMentions } from './mention.js';
import { initActivity } from './activity.js';
import { initVotes } from './vote.js';
import { initPresence } from './presence.js';

const plugin = {
  name: 'work',
  init(root) {
    initTasks(root);
    initSums(root);
    initOkrs(root);
    initTimesheets(root);
    initTrackers(root);
    initPermissions(root);
    initChains(root);
    initMentions(root);
    initActivity(root);
    initVotes(root);
    initPresence(root);
  },
};

export default plugin;
export { plugin as work };

if (typeof window !== 'undefined') {
  if (window.Xsenze && typeof window.Xsenze.use === 'function') window.Xsenze.use(plugin);
  else (window.XsenzePlugins = window.XsenzePlugins || []).push(plugin);
}

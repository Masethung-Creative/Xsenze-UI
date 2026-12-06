// Optional work pack: the parts of work software. A task panel with sub-tasks, history and comments; totals that
// keep up with a backlog or sprint (and warn past a capacity); goals with key results and check-ins; a timesheet,
// a time tracker, a permissions grid and an approval chain; mentions, an activity log, votes and presence; an import
// mapper for CSV files and a dashboard of cards each person arranges; a rule builder for automations and a process
// editor whose steps move on a grid; a log viewer, a diff view, a pipeline and SLA timers. The backlog, the roadmap and the moving of
// dashboard cards are the data pack's lists in order. CSS: dist/xsenze-work.css.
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
import { initImports } from './import.js';
import { initWidgets } from './widgets.js';
import { initRules } from './rules.js';
import { initProcesses } from './process.js';
import { initLogs } from './log.js';
import { initDiffs } from './diff.js';
import { initPipelines } from './pipeline.js';

const plugin = {
  name: 'work',
  init(root, helpers) {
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
    initImports(root);
    initWidgets(root, helpers);
    initRules(root);
    initProcesses(root);
    initLogs(root);
    initDiffs(root);
    initPipelines(root);
  },
};

export default plugin;
export { plugin as work };

if (typeof window !== 'undefined') {
  if (window.Xsenze && typeof window.Xsenze.use === 'function') window.Xsenze.use(plugin);
  else (window.XsenzePlugins = window.XsenzePlugins || []).push(plugin);
}

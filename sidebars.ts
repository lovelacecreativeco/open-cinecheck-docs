import {readdirSync, readFileSync} from 'node:fs';
import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

/** The API's pages of addresses in the order the app wrote them (`sidebar_position`), so a new part shows up by itself. */
const REST = 'docs/developers/rest';
const rest = readdirSync(REST).filter((f) => f !== 'index.md')
  .map((f) => ({id: `developers/rest/${f.slice(0, -3)}`, at: Number(/^sidebar_position: (\d+)/m.exec(readFileSync(`${REST}/${f}`, 'utf8'))?.[1])}))
  .sort((a, b) => a.at - b.at).map((x) => x.id);

const plugin = (label: string, ids: string[]) => ({type: 'category' as const, label, collapsed: false, items: ids.map((i) => `plugins/${i}`)});

const sidebars: SidebarsConfig = {
  guide: [
    'index',
    {type: 'category', label: 'Start', collapsed: false, items: ['start/try-it', 'start/first-run', 'start/bring-in-your-gear', 'start/print-labels', 'start/first-checkout', 'start/menu']},
    {type: 'category', label: 'At the counter', collapsed: false, items: ['counter/home', 'counter/booking', 'counter/scan-out', 'counter/check-in', 'counter/lists', 'counter/who-has-what', 'counter/problems', 'counter/on-a-phone', 'counter/when-it-is-down', 'people/people']},
    {type: 'category', label: 'Your gear', collapsed: false, items: ['catalog/overview', 'catalog/models', 'catalog/items', 'catalog/kits', 'catalog/counted-stock', 'catalog/labels', 'catalog/label-design', 'catalog/spreadsheets']},
    {type: 'category', label: 'Your team', collapsed: false, items: ['team/overview', 'team/signing-in', 'team/your-account', 'settings/people', 'settings/roles']},
    {type: 'category', label: 'Settings', collapsed: false, items: ['settings/overview', 'settings/general', 'settings/home-page', 'settings/colors', 'settings/rules', 'settings/email', 'settings/documents', 'settings/custom-fields', 'settings/locations', 'settings/setup-guide', 'settings/system-status', 'settings/activity', 'settings/what-is-kept']},
    {type: 'category', label: 'Look up', collapsed: false, items: ['reference/settings', 'reference/permissions', 'reference/spreadsheet-columns', 'reference/words', 'reference/limits']},
  ],
  plugins: [
    'plugins/index',
    plugin('Checking gear out', ['quick-checkout', 'walk-in', 'kiosks', 'handoff', 'hours', 'semesters', 'borrowing-limits', 'reminders', 'morning-list', 'shift-notes', 'calendar', 'waitlist', 'long-loans', 'productions', 'assistant']),
    plugin('Agreements', ['checkout-agreement', 'user-agreement', 'terms']),
    plugin('People', ['rosters', 'certifications', 'holds', 'group-email', 'tasks', 'time-tracking', 'staffing', 'student-workers']),
    plugin('Rooms, labs and vehicles', ['rooms', 'lab-checkin', 'vehicles']),
    plugin('Reports', ['dashboards', 'insights', 'counter-screen', 'notify']),
    plugin('Looking after the gear', ['incidents', 'maintenance', 'audits', 'tags', 'label-stocks', 'picture-search', 'keywords']),
    plugin('Business', ['pricing', 'packages', 'profit', 'booking-time', 'crew', 'crm', 'projects', 'supply', 'insurance', 'storefront', 'portal', 'stripe', 'paypal']),
    plugin('Connections', ['workflows', 'mailbox', 'api', 'webhooks', 'slack', 'teams', 'postmark', 'emailit', 'google', 'microsoft']),
  ],
  hosting: ['hosting/overview', 'hosting/install', 'hosting/reverse-proxy', 'hosting/configuration', 'hosting/backups', 'hosting/updates', 'hosting/security', 'hosting/privacy', 'hosting/student-ids', 'hosting/troubleshooting', 'hosting/demo', 'hosting/test-site'],
  developers: [
    'developers/overview',
    {type: 'category', label: 'Connect a program', collapsed: false, items: [
      'developers/api',
      {type: 'category', label: 'Every address', link: {type: 'doc', id: 'developers/rest/index'}, items: rest},
      'developers/shop-api', 'developers/webhooks', 'developers/mcp', 'developers/workflows',
    ]},
    {type: 'category', label: 'Write a plugin', collapsed: false, items: ['developers/write-a-plugin', 'developers/plugin-contract', 'developers/your-own-widget-or-figure', 'developers/plugins-inside']},
    {type: 'category', label: 'Change the app', collapsed: false, items: [
      'developers/extending', 'developers/how-it-is-built', 'developers/working-on-the-code', 'developers/database', 'developers/inside-the-core', 'developers/core-and-plugins', 'developers/lessons',
      {type: 'category', label: 'The code, page by page', link: {type: 'doc', id: 'developers/code/pages-and-forms'}, items: ['bookings', 'catalog', 'people', 'labels', 'spreadsheets', 'settings', 'signing-in', 'plugin-pages', 'public', 'demo', 'modules', 'server-modules', 'components'].map((p) => `developers/code/${p}`)},
    ]},
    {type: 'category', label: 'Notes from building it', items: ['plugin-outcomes', 'plugin-audiences', 'plugin-crossings', 'plugin-gaps', 'compared', 'walkthroughs', 'desktop'].map((p) => `developers/notes/${p}`)},
  ],
};
export default sidebars;

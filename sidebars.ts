import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const plugin = (label: string, ids: string[]) => ({type: 'category' as const, label, collapsed: false, items: ids.map((i) => `plugins/${i}`)});

const sidebars: SidebarsConfig = {
  guide: [
    'index',
    {type: 'category', label: 'Start', collapsed: false, items: ['start/try-it', 'start/first-run', 'start/bring-in-your-gear', 'start/print-labels', 'start/first-checkout']},
    {type: 'category', label: 'At the counter', collapsed: false, items: ['counter/today', 'counter/booking', 'counter/scan-out', 'counter/check-in', 'counter/who-has-what', 'counter/problems', 'counter/on-a-phone', 'counter/when-it-is-down', 'people/people']},
    {type: 'category', label: 'Your gear', collapsed: false, items: ['catalog/overview', 'catalog/models', 'catalog/items', 'catalog/kits', 'catalog/counted-stock', 'catalog/labels', 'catalog/spreadsheets']},
    {type: 'category', label: 'Settings', collapsed: false, items: ['settings/overview', 'settings/general', 'settings/home-page', 'settings/colors', 'settings/rules', 'settings/people', 'settings/roles', 'settings/email', 'settings/documents', 'settings/custom-fields', 'settings/locations', 'settings/setup-guide', 'settings/system-status', 'settings/activity']},
    {type: 'category', label: 'Look up', collapsed: false, items: ['reference/settings', 'reference/permissions', 'reference/spreadsheet-columns', 'reference/words', 'reference/limits']},
  ],
  plugins: [
    'plugins/index',
    plugin('Checking gear out', ['quick-checkout', 'walk-in', 'kiosks', 'handoff', 'hours', 'semesters', 'borrowing-limits', 'reminders', 'calendar', 'waitlist', 'productions', 'assistant']),
    plugin('Agreements', ['checkout-agreement', 'user-agreement', 'terms']),
    plugin('People', ['rosters', 'certifications', 'holds', 'time-tracking', 'staffing', 'student-workers']),
    plugin('Rooms and labs', ['rooms', 'lab-checkin']),
    plugin('Reports', ['dashboards', 'insights', 'counter-screen', 'notify']),
    plugin('Looking after the gear', ['incidents', 'maintenance', 'audits', 'tags', 'label-stocks', 'picture-search']),
    plugin('Business', ['pricing', 'packages', 'crm', 'projects', 'supply', 'insurance', 'storefront', 'portal', 'stripe', 'paypal']),
    plugin('Connections', ['api', 'webhooks', 'slack', 'teams', 'postmark', 'emailit', 'google', 'microsoft']),
  ],
  hosting: ['hosting/overview', 'hosting/install', 'hosting/reverse-proxy', 'hosting/configuration', 'hosting/backups', 'hosting/updates', 'hosting/security', 'hosting/privacy', 'hosting/student-ids', 'hosting/troubleshooting'],
  developers: ['developers/overview', 'developers/extending', 'developers/api', 'developers/mcp', 'developers/webhooks', 'developers/write-a-plugin', 'developers/plugin-contract', 'developers/database'],
};
export default sidebars;

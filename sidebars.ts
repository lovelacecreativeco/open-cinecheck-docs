import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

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
  hosting: ['hosting/overview', 'hosting/install', 'hosting/reverse-proxy', 'hosting/configuration', 'hosting/backups', 'hosting/updates', 'hosting/security', 'hosting/privacy', 'hosting/student-ids', 'hosting/troubleshooting', 'hosting/demo'],
  developers: ['developers/overview', 'developers/extending', 'developers/api', 'developers/mcp', 'developers/webhooks', 'developers/shop-api', 'developers/workflows', 'developers/write-a-plugin', 'developers/plugin-contract', 'developers/database'],
};
export default sidebars;

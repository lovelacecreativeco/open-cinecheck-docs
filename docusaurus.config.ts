import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import {themes} from 'prism-react-renderer';

// Where the site is served, always under /docs. Set SITE_URL to put a copy of it at an address of your own.
const url = process.env.SITE_URL ?? 'https://opencinecheck.com';
const app = 'https://github.com/lovelacecreativeco/open-cinecheck';

// Code in light mode: GitHub's colors, darkened to stay readable (4.5 to 1) on the page's gray.
const DARKER: Record<string, string> = {'#999988': '#5f6368', '#e3116c': '#b30d55', '#393A34': '#24262b', '#36acaa': '#0b6b69', '#00a4db': '#00607f', '#d73a49': '#a92534', '#6f42c1': '#5c34a8', '#00009f': '#00009f'};
const codeColors = {...themes.github, styles: themes.github.styles.map((x) => ({...x, style: {...x.style, opacity: 1, ...(x.style.color ? {color: DARKER[x.style.color] ?? x.style.color} : {})}}))};
// The dark look's comments were 3:1 on their background; this is over 6:1.
const darkCodeColors = {...themes.dracula, styles: themes.dracula.styles.map((x) => (x.types.includes('comment') ? {...x, style: {...x.style, color: '#a3b1da'}} : x))};

const config: Config = {
  title: 'Open CineCheck',
  tagline: 'Equipment checkout you run yourself',
  favicon: 'img/favicon.svg',
  url,
  baseUrl: '/docs/',
  trailingSlash: false,
  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',
  // Cascade layers off: the stand-in for them made Docusaurus's own colors win over src/css/custom.css.
  future: {v4: {removeLegacyPostBuildHeadAttribute: true, useCssCascadeLayers: false}, faster: true},
  // .mdx pages may use components; .md pages (copied from the app's repository) are plain Markdown.
  markdown: {format: 'detect', hooks: {onBrokenMarkdownLinks: 'throw', onBrokenMarkdownImages: 'throw'}},
  i18n: {defaultLocale: 'en', locales: ['en']},
  presets: [
    ['classic', {
      docs: {sidebarPath: './sidebars.ts', routeBasePath: '/', breadcrumbs: true},
      blog: false,
      sitemap: {ignorePatterns: ['/docs/search']},
      theme: {customCss: './src/css/custom.css'},
    } satisfies Preset.Options],
  ],
  themes: [
    ['@easyops-cn/docusaurus-search-local', {
      hashed: true, indexBlog: false, indexPages: true, docsRouteBasePath: '/', highlightSearchTermsOnTargetPage: true, searchBarShortcutHint: true, explicitSearchResultPath: true,
      // Written from the code, for somebody who knows the name: they would bury the pages people look for.
      ignoreFiles: [/developers\/code\//, /developers\/rest\/shapes/],
    }],
  ],
  themeConfig: {
    image: 'img/social.jpg',
    colorMode: {defaultMode: 'light', respectPrefersColorScheme: true},
    docs: {sidebar: {hideable: true, autoCollapseCategories: true}},
    tableOfContents: {minHeadingLevel: 2, maxHeadingLevel: 3},
    navbar: {
      title: 'Open CineCheck',
      logo: {alt: '', src: 'img/logo.svg', srcDark: 'img/logo-dark.svg', width: 24, height: 24},
      items: [
        {type: 'docSidebar', sidebarId: 'guide', label: 'Guide', position: 'left'},
        {type: 'docSidebar', sidebarId: 'plugins', label: 'Plugins', position: 'left'},
        {type: 'docSidebar', sidebarId: 'hosting', label: 'Hosting', position: 'left'},
        {type: 'docSidebar', sidebarId: 'developers', label: 'Developers', position: 'left'},
        {href: app, label: 'Source code', position: 'right'},
      ],
    },
    footer: {
      links: [
        {title: 'Start', items: [{label: 'Try it with sample gear', to: '/docs/start/try-it'}, {label: 'Install it', to: '/docs/hosting/install'}, {label: 'First run', to: '/docs/start/first-run'}]},
        {title: 'Look up', items: [{label: 'Every setting', to: '/docs/reference/settings'}, {label: 'Permissions', to: '/docs/reference/permissions'}, {label: 'Spreadsheet columns', to: '/docs/reference/spreadsheet-columns'}]},
        {title: 'Project', items: [{label: 'About Open CineCheck', href: 'https://opencinecheck.com/'}, {label: 'Source code', href: app}, {label: 'Report a problem', href: `${app}/issues`}, {label: 'License (AGPL-3.0)', href: `${app}/blob/main/LICENSE`}]},
      ],
    },
    prism: {theme: codeColors, darkTheme: darkCodeColors, additionalLanguages: ['bash', 'json', 'nginx', 'ini', 'http']},
  } satisfies Preset.ThemeConfig,
};
export default config;

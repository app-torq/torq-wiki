import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'torq docs',
  tagline: 'Official user and operator documentation for torq — the self-hosted maintenance logbook and repair tracker.',
  favicon: 'img/favicon.svg',

  url: 'https://docs.torq-app.tech',
  baseUrl: '/',
  trailingSlash: false,

  headTags: [
    {
      tagName: 'link',
      attributes: {
        rel: 'apple-touch-icon',
        href: '/img/apple-touch-icon.png',
      },
    },
    {
      tagName: 'meta',
      attributes: {
        name: 'theme-color',
        content: '#09090b',
      },
    },
  ],

  organizationName: 'app-torq',
  projectName: 'torq-wiki',

  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  future: {
    v4: true,
    faster: true,
  },

  markdown: {
    mermaid: true,
    hooks: {
      onBrokenMarkdownLinks: 'throw',
    },
  },

  themes: [
    '@docusaurus/theme-mermaid',
    [
      '@easyops-cn/docusaurus-search-local',
      {
        hashed: true,
        indexDocs: true,
        indexBlog: true,
        indexPages: false,
        docsRouteBasePath: '/docs',
        blogRouteBasePath: '/blog',
        highlightSearchTermsOnTargetPage: true,
        explicitSearchResultPath: true,
      },
    ],
  ],

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          routeBasePath: 'docs',
          editUrl: 'https://github.com/app-torq/torq-wiki/edit/main/',
          showLastUpdateTime: false,
        },
        blog: {
          showReadingTime: true,
          blogTitle: 'torq blog',
          blogDescription: 'torq release notes, guides and comparisons for the self-hosted maintenance logbook and repair tracker for cars, motorcycles and machines.',
          blogSidebarTitle: 'Recent posts',
          blogSidebarCount: 'ALL',
          sortPosts: 'descending',
          feedOptions: {
            title: 'torq blog',
            description: 'torq release notes, guides and comparisons.',
            type: ['rss', 'atom'],
            xslt: true,
          },
          editUrl: 'https://github.com/app-torq/torq-wiki/edit/main/',
          onInlineTags: 'warn',
          onInlineAuthors: 'throw',
          onUntruncatedBlogPosts: 'warn',
        },
        sitemap: {
          lastmod: 'date',
          changefreq: 'weekly',
          priority: 0.5,
          ignorePatterns: [
            '/search',
            '/search/**',
            '/blog/tags',
            '/blog/tags/**',
            '/blog/authors',
            '/blog/authors/**',
            '/blog/archive',
            '/impressum',
            '/datenschutz',
          ],
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    image: 'img/og.png',
    metadata: [
      {property: 'og:site_name', content: 'torq docs'},
      {property: 'og:type', content: 'website'},
      {property: 'og:image:width', content: '1200'},
      {property: 'og:image:height', content: '630'},
      {
        property: 'og:image:alt',
        content: 'torq — self-hosted car and motorcycle maintenance logbook',
      },
    ],
    colorMode: {
      defaultMode: 'dark',
      disableSwitch: false,
      respectPrefersColorScheme: false,
    },
    docs: {
      sidebar: {
        hideable: true,
        autoCollapseCategories: false,
      },
    },
    navbar: {
      title: '',
      logo: {
        alt: 'torq',
        src: 'img/torq-logo-w-title-light.svg',
        srcDark: 'img/torq-logo-w-title-dark.svg',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'docsSidebar',
          position: 'left',
          label: 'Docs',
        },
        {
          to: '/blog',
          label: 'Blog',
          position: 'left',
        },
        {
          href: 'https://demo.torq-app.tech',
          label: 'Live Demo',
          position: 'right',
        },
        {
          href: 'https://www.torq-app.tech',
          label: 'Website',
          position: 'right',
        },
        {
          href: 'https://github.com/app-torq/torq',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      links: [
        {
          title: 'Documentation',
          items: [
            {label: 'Overview', to: '/docs/intro'},
            {label: 'Installation', to: '/docs/getting-started/installation'},
            {label: 'Configuration', to: '/docs/getting-started/configuration'},
            {label: 'Data & Backups', to: '/docs/operations/data-and-backups'},
          ],
        },
        {
          title: 'Project',
          items: [
            {label: 'Website', href: 'https://www.torq-app.tech'},
            {label: 'Live Demo', href: 'https://demo.torq-app.tech'},
            {label: 'torq Repository', href: 'https://github.com/app-torq/torq'},
            {label: 'Contributor Guide', href: 'https://github.com/app-torq/torq/blob/main/CONTRIBUTING.md'},
          ],
        },
        {
          title: 'Legal',
          items: [
            {label: 'Impressum (Legal Notice)', to: '/impressum'},
            {label: 'Datenschutz (Privacy Policy)', to: '/datenschutz'},
            {label: 'MIT License', href: 'https://github.com/app-torq/torq-wiki/blob/main/LICENSE'},
          ],
        },
      ],
      copyright: `© ${new Date().getFullYear()} torq-app.tech · MIT License`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['bash', 'yaml', 'json', 'ini', 'nginx'],
    },
    mermaid: {
      theme: {light: 'neutral', dark: 'dark'},
    },
  } satisfies Preset.ThemeConfig,
};

export default config;

import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import type * as OpenApiPlugin from 'docusaurus-plugin-openapi-docs';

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
    'docusaurus-theme-openapi-docs',
    [
      '@easyops-cn/docusaurus-search-local',
      {
        hashed: true,
        indexDocs: true,
        indexBlog: true,
        indexPages: false,
        docsRouteBasePath: ['/docs', '/api'],
        blogRouteBasePath: ['/blog', '/guides'],
        highlightSearchTermsOnTargetPage: true,
        explicitSearchResultPath: true,
      },
    ],
  ],

  plugins: [
    [
      '@docusaurus/plugin-content-docs',
      {
        id: 'api',
        path: 'api',
        routeBasePath: 'api',
        sidebarPath: './sidebarsApi.ts',
        docItemComponent: '@theme/ApiItem',
        showLastUpdateTime: false,
      },
    ],
    [
      'docusaurus-plugin-openapi-docs',
      {
        id: 'openapi',
        docsPluginId: 'api',
        config: {
          torq: {
            specPath: 'openapi/openapi.prepared.yaml',
            outputDir: 'api',
            hideSendButton: true,
            sidebarOptions: {
              groupPathsBy: 'tag',
              categoryLinkSource: 'tag',
            },
          } satisfies OpenApiPlugin.Options,
        },
      },
    ],
    [
      '@docusaurus/plugin-content-blog',
      {
        id: 'guides',
        path: 'guides',
        routeBasePath: 'guides',
        authorsMapPath: '../blog/authors.yml',
        showReadingTime: true,
        blogTitle: 'torq guides',
        blogDescription:
          'Guides and comparisons for torq, the self-hosted maintenance logbook: setups, integrations and how torq fits next to other tools.',
        blogSidebarTitle: 'All guides',
        blogSidebarCount: 'ALL',
        sortPosts: 'descending',
        feedOptions: {
          title: 'torq guides',
          description: 'Guides and comparisons for torq.',
          type: ['rss', 'atom'],
          xslt: true,
        },
        editUrl: 'https://github.com/app-torq/torq-wiki/edit/main/',
        onInlineTags: 'warn',
        onInlineAuthors: 'throw',
        onUntruncatedBlogPosts: 'warn',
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
          blogTitle: 'torq release notes',
          blogDescription: 'Release notes for torq, the self-hosted maintenance logbook and repair tracker: new features, fixes and upgrade notes for every version.',
          blogSidebarTitle: 'Recent posts',
          blogSidebarCount: 'ALL',
          sortPosts: 'descending',
          feedOptions: {
            title: 'torq release notes',
            description: 'New torq releases and project news.',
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
            '/guides/tags',
            '/guides/tags/**',
            '/guides/authors',
            '/guides/authors/**',
            '/guides/archive',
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
          type: 'docSidebar',
          sidebarId: 'apiSidebar',
          docsPluginId: 'api',
          position: 'left',
          label: 'API',
        },
        {
          to: '/blog',
          label: 'Release Notes',
          position: 'left',
        },
        {
          to: '/guides',
          label: 'Guides',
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
            {label: 'API Reference', to: '/api/torq-api'},
            {label: 'Guides', to: '/guides'},
            {label: 'Release Notes', to: '/blog'},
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
      copyright: `© ${new Date().getFullYear()} Marek Beckmann · MIT License`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['bash', 'yaml', 'json', 'ini', 'nginx', 'http', 'go'],
    },
    languageTabs: [
      {
        highlight: 'http',
        language: 'http',
        logoClass: 'http',
      },
      {
        highlight: 'bash',
        language: 'curl',
        logoClass: 'curl',
      },
      {
        highlight: 'python',
        language: 'python',
        logoClass: 'python',
        variant: 'Requests',
      },
      {
        highlight: 'go',
        language: 'go',
        logoClass: 'go',
      },
      {
        highlight: 'javascript',
        language: 'javascript',
        logoClass: 'javascript',
        variant: 'Fetch',
      },
    ],
    mermaid: {
      theme: {light: 'neutral', dark: 'dark'},
    },
  } satisfies Preset.ThemeConfig,
};

export default config;

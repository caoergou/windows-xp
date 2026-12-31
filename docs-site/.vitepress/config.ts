import { defineConfig, type HeadConfig } from 'vitepress';

const DOCS_URL = 'https://windows-xp.itseric.dev/docs/';
const isApiPage = (path: string) => /^(zh\/)?api\//.test(path);

// The docs site is served under the same GitHub Pages domain as the landing
// page (#160), one level down at /docs/ (#214).
export default defineConfig({
  base: '/docs/',
  title: 'Windows XP Desktop Engine',
  description:
    'Docs for @caoergou/windows-xp — an embeddable, scriptable Windows XP desktop engine for React.',
  srcExclude: ['README.md'],
  cleanUrls: true,
  lastUpdated: true,
  head: [['link', { rel: 'icon', href: '/favicon.ico' }]],

  // The generated TypeDoc pages stay crawlable, but only guides are submitted.
  sitemap: {
    hostname: DOCS_URL,
    transformItems: items => items.filter(item => !isApiPage(item.url)),
  },

  transformHead({ pageData, title, description, siteConfig }) {
    const { relativePath } = pageData;
    if (relativePath === '404.md') return [];
    const toUrl = (path: string) =>
      DOCS_URL + path.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '');
    const url = toUrl(relativePath);
    const isZh = relativePath.startsWith('zh/');
    const head: HeadConfig[] = [
      ['link', { rel: 'canonical', href: url }],
      ['meta', { property: 'og:type', content: 'website' }],
      ['meta', { property: 'og:title', content: title }],
      ['meta', { property: 'og:description', content: description }],
      ['meta', { property: 'og:url', content: url }],
      ['meta', { property: 'og:locale', content: isZh ? 'zh_CN' : 'en_US' }],
      ['meta', { property: 'og:image', content: new URL('/images/og.png', DOCS_URL).href }],
      ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ];

    const enPath = isZh ? relativePath.slice('zh/'.length) : relativePath;
    const zhPath = `zh/${enPath}`;
    if (siteConfig.pages.includes(enPath) && siteConfig.pages.includes(zhPath)) {
      for (const [hreflang, path] of [
        ['en', enPath],
        ['zh-CN', zhPath],
        ['x-default', enPath],
      ]) {
        head.push(['link', { rel: 'alternate', hreflang, href: toUrl(path) }]);
      }
    }
    return head;
  },

  themeConfig: {
    nav: [
      { text: 'Guide', link: '/guide/getting-started' },
      { text: 'Events', link: '/guide/events' },
      { text: 'Components', link: '/components' },
      { text: 'API', link: '/api/' },
      { text: 'Live demo', link: 'https://windows-xp.itseric.dev/demo/en/' },
      { text: 'npm', link: 'https://www.npmjs.com/package/@caoergou/windows-xp' },
    ],
    sidebar: {
      '/': [
        {
          text: 'Getting started',
          items: [
            { text: 'Installation & quick start', link: '/guide/getting-started' },
            { text: 'Props reference', link: '/guide/props' },
            { text: 'Keyboard shortcuts', link: '/guide/keyboard' },
          ],
        },
        {
          text: 'Content & scripting',
          items: [
            { text: 'Make the desktop yours', link: '/guide/content' },
            { text: 'Build a blog on the desktop', link: '/guide/blog' },
            { text: 'Events & imperative control', link: '/guide/events' },
            { text: 'Scenario system', link: '/guide/scenarios' },
            { text: 'Guided lessons', link: '/guide/lessons' },
          ],
        },
        {
          text: 'Embedding',
          items: [
            { text: 'Embedding in a host app', link: '/guide/embedding' },
            { text: 'SSR / Next.js', link: '/guide/ssr' },
            { text: 'Subpath imports & primitives', link: '/guide/subpaths' },
            { text: 'Styling', link: '/guide/styling' },
            { text: 'Performance', link: '/guide/performance' },
            { text: 'Troubleshooting', link: '/guide/troubleshooting' },
          ],
        },
        {
          text: 'Reference',
          items: [
            { text: 'Component gallery', link: '/components' },
            { text: 'API (TypeDoc)', link: '/api/' },
          ],
        },
      ],
    },
    socialLinks: [{ icon: 'github', link: 'https://github.com/caoergou/windows-xp' }],
    search: { provider: 'local' },
    editLink: {
      pattern: 'https://github.com/caoergou/windows-xp/edit/main/docs-site/:path',
      text: 'Edit this page on GitHub',
    },
  },

  // Chinese locale mirrors the README.zh-CN convention (#214). Content pages are
  // English-primary; the zh home + guide index are translated, and the rest
  // fall back gracefully while the translation fills in.
  locales: {
    root: { label: 'English', lang: 'en' },
    zh: {
      label: '简体中文',
      lang: 'zh-CN',
      link: '/zh/',
      themeConfig: {
        nav: [
          { text: '快速开始', link: '/zh/guide/getting-started' },
          { text: '事件', link: '/zh/guide/events' },
          { text: '组件', link: '/zh/components' },
          { text: 'API', link: '/zh/api/' },
          { text: '在线演示', link: 'https://windows-xp.itseric.dev/demo/zh/' },
          { text: 'npm', link: 'https://www.npmjs.com/package/@caoergou/windows-xp' },
        ],
        sidebar: {
          '/zh/': [
            {
              text: '开始',
              items: [
                { text: '安装与快速开始', link: '/zh/guide/getting-started' },
                { text: 'Props 参考', link: '/zh/guide/props' },
                { text: '打造你的专属桌面', link: '/zh/guide/content' },
                { text: '在桌面上搭建博客', link: '/zh/guide/blog' },
                { text: '组件画廊', link: '/zh/components' },
              ],
            },
            {
              text: '核心概念',
              items: [
                { text: '事件与命令式控制', link: '/zh/guide/events' },
                { text: '场景系统', link: '/zh/guide/scenarios' },
                { text: '嵌入宿主应用', link: '/zh/guide/embedding' },
              ],
            },
            {
              text: '更多参考',
              items: [
                { text: '键盘快捷键', link: '/zh/guide/keyboard' },
                { text: '引导式教程', link: '/zh/guide/lessons' },
                { text: 'SSR / Next.js', link: '/zh/guide/ssr' },
                { text: '子路径导入与基础组件', link: '/zh/guide/subpaths' },
                { text: '样式定制', link: '/zh/guide/styling' },
                { text: '性能', link: '/zh/guide/performance' },
                { text: '故障排查', link: '/zh/guide/troubleshooting' },
              ],
            },
            {
              text: 'API 参考',
              items: [
                { text: 'API 总览', link: '/zh/api/' },
                { text: 'WindowsXPProps', link: '/zh/api/index/interfaces/WindowsXPProps' },
                { text: 'XPHandle', link: '/zh/api/index/interfaces/XPHandle' },
                { text: 'XPEvent', link: '/zh/api/index/type-aliases/XPEvent' },
                { text: 'defineApp', link: '/zh/api/registry/functions/defineApp' },
                { text: 'Hooks', link: '/zh/api/hooks/' },
                { text: 'API 速查手册', link: '/zh/guide/api' },
              ],
            },
          ],
        },
        docFooter: { prev: '上一页', next: '下一页' },
        outline: { label: '本页目录' },
        lastUpdatedText: '最后更新',
        editLink: {
          pattern: 'https://github.com/caoergou/windows-xp/edit/main/docs-site/:path',
          text: '在 GitHub 上编辑此页',
        },
      },
    },
  },

  // Cross-page anchors carried over from the single USAGE.md and links into the
  // repo's /docs/*.md and the sibling Pages routes (/demo/, /gallery/) aren't part
  // of this VitePress graph — don't fail the build on them.
  ignoreDeadLinks: true,
});

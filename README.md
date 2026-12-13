<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="static/img/torq-logo-w-title-dark.svg">
  <img alt="torq" src="static/img/torq-logo-w-title-light.svg" width="280">
</picture>

**Official user and operator wiki for [torq](https://github.com/app-torq/torq), live at [docs.torq-app.tech](https://docs.torq-app.tech).**

Built with Docusaurus · Deployed via Cloudflare Pages · Zero tracking

[![Docs](https://img.shields.io/badge/docs-docs.torq--app.tech-f59e0b)](https://docs.torq-app.tech)
[![Built with Docusaurus](https://img.shields.io/badge/built%20with-Docusaurus%203-2ecc71?logo=docusaurus&logoColor=white)](https://docusaurus.io)
[![Cloudflare Pages](https://img.shields.io/badge/deployed%20on-Cloudflare%20Pages-F38020?logo=cloudflare&logoColor=white)](https://pages.cloudflare.com)
[![License: MIT](https://img.shields.io/github/license/app-torq/torq-wiki)](LICENSE)
[![torq Repo](https://img.shields.io/badge/repo-app--torq%2Ftorq-18181b?logo=github)](https://github.com/app-torq/torq)
[![Live Demo](https://img.shields.io/badge/Demo-Available-green)](https://demo.torq-app.tech)

[Live Wiki](https://docs.torq-app.tech) · [torq Repository](https://github.com/app-torq/torq) · [Live Demo](https://demo.torq-app.tech) · [Website](https://www.torq-app.tech)

</div>

> [!IMPORTANT]
> **Maintenance & Source of Truth:** This documentation site is largely maintained by an LLM, sourced from the main [torq repository](https://github.com/app-torq/torq) (it replaced the former GitHub Wiki, whose pages now point here). If you spot an inaccuracy or outdated instruction, please open an issue or pull request.

## Scope

- **For people running torq:** Installation, configuration, reverse-proxy/Cloudflare Tunnel deployment, garage features, roles & permissions, 2FA/passkeys, webhooks/email, and backups.
- **Developer & contributor docs** (building from source, running tests, codebase layout) live in the torq repository: [`CONTRIBUTING.md`](https://github.com/app-torq/torq/blob/main/CONTRIBUTING.md), [`docs/api.md`](https://github.com/app-torq/torq/blob/main/docs/api.md) and [`docs/deployment.md`](https://github.com/app-torq/torq/blob/main/docs/deployment.md).

## Blog

The blog announces torq releases, not changes to this site. Its feeds (`/blog/rss.xml`, `/blog/atom.xml`) are how self-hosters follow new versions.

- **Feature releases** (`v1.x.0`) get a post, in the same pull request as the docs pages for the new features. Merge it right after the release is published, never before.
- **Patch releases** get a post only when they fix a security issue.
- A post is short: the highlights in a few sentences each, with links to their docs pages, upgrade notes if any, and a link to the full release notes on GitHub. It doesn't repeat the whole changelog.
- File name `blog/YYYY-MM-DD-torq-vX-Y-Z.mdx`, title `torq vX.Y.Z: <headline>`, `authors: [marek]`, `tags: [release]` (plus `security` for security fixes), and a `{/* truncate */}` after the first paragraph.
- The GitHub release notes link back to the post.

## Local development

Requires Node.js 22 (see `.nvmrc`).

```bash
npm ci              # Install dependencies
npm start           # Local dev server (http://localhost:3000)
npm run typecheck   # TypeScript check
npm run build       # Production static build to build/
npm run check       # Post-build verification (scripts/check-build.mjs)
npm run serve       # Preview the production build locally
```

Always run `npm run typecheck && npm run build && npm run check` before committing.

## Deployment

Hosted on **Cloudflare Pages** at [`https://docs.torq-app.tech`](https://docs.torq-app.tech):

- **Production branch:** `main`
- **Build command:** `npm run build`
- **Output directory:** `build`
- **Environment variable:** `NODE_VERSION=22`

Every push to `main` is automatically built and deployed by Cloudflare Pages. Security and caching headers are configured in [`static/_headers`](static/_headers).

## License

[MIT](LICENSE)

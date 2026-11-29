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

[Live Wiki](https://docs.torq-app.tech) · [torq Repository](https://github.com/app-torq/torq) · [GitHub Wiki](https://github.com/app-torq/torq/wiki) · [Live Demo](https://demo.torq-app.tech) · [Website](https://www.torq-app.tech)

</div>

> [!IMPORTANT]
> **Maintenance & Source of Truth:** This documentation site is largely maintained by an LLM, sourced from the [torq GitHub Wiki](https://github.com/app-torq/torq/wiki) and operator guides in the main [torq repository](https://github.com/app-torq/torq). If you spot an inaccuracy or outdated instruction, please open an issue or pull request.

## Scope

- **For people running torq:** Installation, configuration, reverse-proxy/Cloudflare Tunnel deployment, garage features, roles & permissions, 2FA/passkeys, webhooks/email, and backups.
- **Developer & contributor docs** (building from source, running tests, codebase layout) remain exclusively in the [torq GitHub Wiki (`Development`)](https://github.com/app-torq/torq/wiki/Development).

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

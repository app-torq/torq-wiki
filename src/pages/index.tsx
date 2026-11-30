import React from 'react';
import Head from '@docusaurus/Head';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import {useColorMode} from '@docusaurus/theme-common';
import HomeCards from '@site/src/components/HomeCards';
import styles from './index.module.css';

const JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': 'https://docs.torq-app.tech/#website',
      url: 'https://docs.torq-app.tech',
      name: 'torq docs',
      description:
        'Official user and operator documentation for torq — the self-hosted maintenance logbook and DIY repair tracker for cars and motorcycles.',
      inLanguage: 'en',
      publisher: {'@id': 'https://docs.torq-app.tech/#organization'},
    },
    {
      '@type': 'Organization',
      '@id': 'https://docs.torq-app.tech/#organization',
      name: 'torq',
      url: 'https://www.torq-app.tech',
      logo: 'https://docs.torq-app.tech/img/torq-logo.svg',
      sameAs: ['https://www.torq-app.tech', 'https://github.com/app-torq/torq'],
    },
  ],
};

function HeroLogo(): React.JSX.Element {
  const {colorMode} = useColorMode();
  return (
    <img
      src={
        colorMode === 'dark'
          ? '/img/torq-logo-w-title-dark.svg'
          : '/img/torq-logo-w-title-light.svg'
      }
      alt="torq"
      width={186}
      height={56}
      className={styles.logo}
    />
  );
}

export default function Home(): React.JSX.Element {
  return (
    <Layout
      title="Self-Hosted Car & Motorcycle Maintenance Logbook"
      description="Official user and operator documentation for torq — install with Docker, configure reverse proxies, manage roles, backups, webhooks, and track vehicle maintenance.">
      <Head>
        <script type="application/ld+json">{JSON.stringify(JSON_LD)}</script>
      </Head>
      <header className={styles.hero}>
        <div className="container">
          <HeroLogo />
          <h1 className="hero__title" style={{fontSize: '2rem', marginBottom: '0.75rem'}}>
            Official User &amp; Operator Wiki
          </h1>
          <p className={styles.subtitle}>
            Install, configure, back up, and run <strong>torq</strong> — the self-hosted maintenance
            logbook and DIY repair tracker for cars and motorcycles.
          </p>
          <div className={styles.actions}>
            <Link className="button button--primary button--lg" to="/docs/intro">
              Read the Docs
            </Link>
            <Link
              className="button button--secondary button--lg"
              to="/docs/getting-started/installation">
              Quick Start
            </Link>
            <Link className="button button--outline button--secondary button--lg" to="/blog">
              Release Notes
            </Link>
          </div>
        </div>
      </header>

      <main>
        <section className={styles.screenshots}>
          <div className="container">
            <div className={styles.screenshotGrid}>
              <img
                src="/img/screenshot-vehicle.webp"
                alt="torq vehicle overview with details and odometer history"
                width={1360}
                height={820}
                decoding="async"
                className={styles.screenshotImg}
              />
              <img
                src="/img/screenshot-repairs.webp"
                alt="torq self-repair projects board from planned to completed"
                width={1360}
                height={820}
                decoding="async"
                className={styles.screenshotImg}
              />
            </div>
          </div>
        </section>

        <HomeCards />
      </main>
    </Layout>
  );
}

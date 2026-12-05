import React from 'react';
import Head from '@docusaurus/Head';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import {useColorMode} from '@docusaurus/theme-common';
import HomeCards from '@site/src/components/HomeCards';
import ZoomableImage from '@site/src/components/ZoomableImage';
import styles from './index.module.css';

// Same entities as www.torq-app.tech, so search engines see one project with one maintainer.
const MAINTAINER_ID = 'https://www.torq-app.tech/#maintainer';

const JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': 'https://docs.torq-app.tech/#website',
      url: 'https://docs.torq-app.tech',
      name: 'torq docs',
      description:
        'Official user and operator documentation for torq, the self-hosted maintenance logbook and DIY repair tracker for cars, motorcycles and machines.',
      inLanguage: 'en',
      publisher: {'@id': MAINTAINER_ID},
      about: {'@id': 'https://www.torq-app.tech/#software'},
    },
    {
      '@type': 'Person',
      '@id': MAINTAINER_ID,
      name: 'Marek Beckmann',
      sameAs: ['https://github.com/marekbeckmann'],
    },
    {
      '@type': 'SoftwareApplication',
      '@id': 'https://www.torq-app.tech/#software',
      name: 'torq',
      url: 'https://www.torq-app.tech/',
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'Docker, Linux, Web',
      softwareHelp: 'https://docs.torq-app.tech',
      sameAs: ['https://github.com/app-torq/torq'],
      publisher: {'@id': MAINTAINER_ID},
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
      description="Documentation for torq, the self-hosted maintenance logbook for cars, motorcycles and machines: install with Docker, reminders, roles, backups, API.">
      <Head>
        <script type="application/ld+json">{JSON.stringify(JSON_LD)}</script>
      </Head>
      <header className={styles.hero}>
        <div className="container">
          <HeroLogo />
          <h1 className="hero__title" style={{fontSize: '2rem', marginBottom: '0.75rem'}}>
            torq documentation
          </h1>
          <p className={styles.subtitle}>
            Install, configure, back up, and run <strong>torq</strong> — the self-hosted maintenance
            logbook and DIY repair tracker for cars, motorcycles and machines.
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
              <ZoomableImage
                src="/img/screenshot-vehicle.webp"
                alt="torq vehicle overview with details and odometer history"
                width={1360}
                height={820}
                decoding="async"
                className={styles.screenshotImg}
              />
              <ZoomableImage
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

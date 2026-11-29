import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import {useColorMode} from '@docusaurus/theme-common';
import HomeCards from '@site/src/components/HomeCards';
import styles from './index.module.css';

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
      className={styles.logo}
    />
  );
}

export default function Home(): React.JSX.Element {
  return (
    <Layout
      title="Official Operator Documentation"
      description="User and operator documentation for torq — the self-hosted maintenance logbook and DIY repair tracker for cars and motorcycles.">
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
              Wiki Release Notes
            </Link>
          </div>
        </div>
      </header>

      <main>
        <section className={styles.screenshots}>
          <div className="container">
            <div className={styles.screenshotGrid}>
              <img
                src="/img/screenshot-vehicle.png"
                alt="torq vehicle overview with details and odometer history"
                className={styles.screenshotImg}
              />
              <img
                src="/img/screenshot-repairs.png"
                alt="torq self-repair projects board from planned to completed"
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

import React from 'react';
import Link from '@docusaurus/Link';
import styles from './HomeCards.module.css';

type CardItem = {
  title: string;
  description: string;
  to: string;
  linkText: string;
};

const CARDS: CardItem[] = [
  {
    title: 'Getting Started',
    description:
      'Run torq in a single Docker container or Compose stack, configure environment variables, and deploy behind a reverse proxy or Cloudflare Tunnel.',
    to: '/docs/getting-started/installation',
    linkText: 'Install & configure',
  },
  {
    title: 'Garage & Maintenance',
    description:
      'Use the offline car and motorcycle catalog, spec sheet auto-fill, operating hour meters, reminders, and aftermarket accessories.',
    to: '/docs/garage/vehicle-catalog',
    linkText: 'Explore garage features',
  },
  {
    title: 'Projects & Sharing',
    description:
      'Organize DIY repairs with custom priorities and tags, print QR labels for your engine bay, or share read-only public vehicle records.',
    to: '/docs/projects-and-sharing/public-vehicle-links',
    linkText: 'Projects & sharing',
  },
  {
    title: 'Access & Branding',
    description:
      'Set up role-based permissions, per-vehicle access, TOTP/passkey two-factor sign-in, self-service password resets, and your shop logo.',
    to: '/docs/access-and-branding/roles-and-permissions',
    linkText: 'Roles & security',
  },
  {
    title: 'Notifications & Phone App',
    description:
      'Connect Discord, ntfy, Gotify, Home Assistant, or SMTP email alerts, and install torq on iOS or Android as a Progressive Web App.',
    to: '/docs/notifications-and-apps/notifications-and-webhooks',
    linkText: 'Notifications & PWA',
  },
  {
    title: 'Operations & Backups',
    description:
      'Back up SQLite safely alongside secret.key, upgrade or roll back containers, inspect REST API levels, and troubleshoot common setups.',
    to: '/docs/operations/data-and-backups',
    linkText: 'Operations guide',
  },
];

export default function HomeCards(): React.JSX.Element {
  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.grid}>
          {CARDS.map((card) => (
            <Link key={card.title} to={card.to} className={styles.card}>
              <h2 className={styles.cardTitle}>{card.title}</h2>
              <p className={styles.cardDescription}>{card.description}</p>
              <span className={styles.cardLink}>{card.linkText} →</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

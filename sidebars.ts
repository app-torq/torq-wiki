import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  docsSidebar: [
    'intro',
    {
      type: 'category',
      label: 'Getting Started',
      collapsed: false,
      items: [
        'getting-started/installation',
        'getting-started/configuration',
        'getting-started/deployment',
      ],
    },
    {
      type: 'category',
      label: 'Garage & Maintenance',
      collapsed: false,
      items: [
        'garage/search',
        'garage/units-and-formats',
        'garage/vehicle-catalog',
        'garage/motorcycles',
        'garage/spec-sheet-auto-fill',
        'garage/spec-sheet-files',
        'garage/odometer-readings',
        'garage/hour-meters',
        'garage/fuel-logging',
        'garage/reminders',
        'garage/service-plan',
        'garage/filling-in-service-entries',
        'garage/formatting-notes',
        'garage/accessories',
        'garage/tyre-and-wheel-sets',
        'garage/condition-reports',
        'garage/inspections',
        'garage/history-pdf',
        'garage/reports',
        'garage/library',
        'garage/importing-data',
        'garage/selling-a-vehicle',
      ],
    },
    {
      type: 'category',
      label: 'Projects & Sharing',
      collapsed: false,
      items: [
        'projects-and-sharing/work-log',
        'projects-and-sharing/project-priorities',
        'projects-and-sharing/project-tags',
        'projects-and-sharing/tool-inventory',
        'projects-and-sharing/qr-codes',
        'projects-and-sharing/public-vehicle-links',
      ],
    },
    {
      type: 'category',
      label: 'Access & Branding',
      collapsed: false,
      items: [
        'access-and-branding/roles-and-permissions',
        'access-and-branding/two-factor-sign-in',
        'access-and-branding/single-sign-on',
        'access-and-branding/password-reset',
        'access-and-branding/invitations',
        'access-and-branding/shop-name-and-logo',
        'access-and-branding/legal-notice-and-privacy',
      ],
    },
    {
      type: 'category',
      label: 'Notifications & Apps',
      collapsed: false,
      items: [
        'notifications-and-apps/notifications-and-webhooks',
        'notifications-and-apps/email-notifications',
        'notifications-and-apps/automating-torq',
        'notifications-and-apps/phone-app',
      ],
    },
    {
      type: 'category',
      label: 'Mobile App',
      collapsed: false,
      items: [
        'mobile/overview',
        'mobile/installation',
        'mobile/connecting',
        'mobile/offline-and-notifications',
        'mobile/qr-and-export',
      ],
    },
    {
      type: 'category',
      label: 'Operations',
      collapsed: false,
      items: [
        'operations/data-and-backups',
        'operations/privacy-notes-for-operators',
        'operations/api-and-apps',
        'operations/troubleshooting',
      ],
    },
  ],
};

export default sidebars;

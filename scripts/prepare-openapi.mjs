import fs from 'node:fs';
import path from 'node:path';
import yaml from 'js-yaml';

const root = path.resolve(import.meta.dirname, '..');
const sourcePath = path.join(root, 'openapi', 'openapi.yaml');
const preparedPath = path.join(root, 'openapi', 'openapi.prepared.yaml');

const TAG_ORDER = [
  {name: 'Instance & Catalog', description: 'Server metadata, branding, and offline vehicle catalog lookups.'},
  {name: 'Authentication & Account', description: 'Sign-in, MFA, passkeys, OIDC, sessions, preferences, and scoped API tokens.'},
  {name: 'Vehicles & Readings', description: 'Vehicles, odometer readings, hour meters, spec sheets, and vehicle sharing.'},
  {name: 'Reminders & Service Plan', description: 'Maintenance reminders and owner-manual service plans.'},
  {name: 'Service Logbook', description: 'Scheduled maintenance log entries and service categories.'},
  {name: 'Self-Repair Projects', description: 'DIY repair projects, work logs, priorities, and tags.'},
  {name: 'Tyres & Accessories', description: 'Tyre and wheel sets, swaps, tread depth, spare wheel, and vehicle accessories.'},
  {name: 'Reports, Search & Import', description: 'Dashboard, garage search, cost reports, history exports, and data import.'},
  {name: 'Attachments', description: 'File and photo uploads linked to records.'},
  {name: 'Fuel', description: 'Fill-ups, fuel economy, and the per-vehicle fuel logging switch.'},
  {name: 'Condition & Inspections', description: 'Condition reports with areas, findings, measurements and damage map; inspection types, inspections, and defects.'},
  {name: 'Tool Inventory', description: 'Tools and their storage: locations, units, compartments, and tools needed by repair projects.'},
  {name: 'Library', description: 'Reference library: PDF documents, page search, captions, bookmarks, and WebDAV import.'},
  {name: 'Notifications & Webhooks', description: 'Outbound webhooks and email notification settings.'},
  {name: 'Users & Roles', description: 'Garage user accounts, invitations, roles, and vehicle access.'},
  {name: 'Public Sharing', description: 'Unauthenticated public vehicle share links.'},
];

function tagForPath(p) {
  if (p.startsWith('/shared')) return 'Public Sharing';
  if (p.startsWith('/instance') || p.startsWith('/setup') || p.startsWith('/catalog') || p.startsWith('/settings/branding') || p.startsWith('/settings/legal') || p.startsWith('/settings/instance')) {
    return 'Instance & Catalog';
  }
  if (p.startsWith('/auth') || p.startsWith('/me')) return 'Authentication & Account';
  if (p.startsWith('/users') || p.startsWith('/roles')) return 'Users & Roles';
  if (p.startsWith('/webhooks') || p.startsWith('/settings/email')) return 'Notifications & Webhooks';
  if (p.startsWith('/attachments')) return 'Attachments';
  if (p.startsWith('/library')) return 'Library';
  if (p.includes('/fill-ups') || p.includes('/fuel-logging')) return 'Fuel';
  if (p.includes('/condition-') || p.includes('/inspection') || p.includes('/damage-marks')) return 'Condition & Inspections';
  if (p.startsWith('/tool') || p === '/repairs/{id}/tools') return 'Tool Inventory';
  if (p.startsWith('/reminders') || p.includes('/service-plan')) return 'Reminders & Service Plan';
  if (p.startsWith('/service-logs') || p.startsWith('/service-categories') || p.includes('/service-item-defaults')) {
    return 'Service Logbook';
  }
  if (p.startsWith('/repairs') || p.startsWith('/repair-')) return 'Self-Repair Projects';
  if (p.includes('/tyre') || p.startsWith('/tyre-sets') || p.includes('/spare-wheel') || p.includes('/accessories') || p.startsWith('/accessories')) {
    return 'Tyres & Accessories';
  }
  if (p.startsWith('/dashboard') || p.startsWith('/search') || p.startsWith('/reports') || p.startsWith('/import') || p.includes('/history') || p.includes('/handover')) {
    return 'Reports, Search & Import';
  }
  if (p.startsWith('/vehicles') || p.startsWith('/hour-meters') || p.startsWith('/spec-entries')) {
    return 'Vehicles & Readings';
  }
  return 'Instance & Catalog';
}

const raw = fs.readFileSync(sourcePath, 'utf8');
const doc = yaml.load(raw);

doc.tags = TAG_ORDER;

const httpMethods = new Set(['get', 'post', 'put', 'patch', 'delete', 'head', 'options']);
for (const [p, item] of Object.entries(doc.paths ?? {})) {
  if (!item || typeof item !== 'object') continue;
  const tag = tagForPath(p);
  for (const [method, op] of Object.entries(item)) {
    if (!httpMethods.has(method) || !op || typeof op !== 'object') continue;
    op.tags = [tag];

    const notes = [];
    if (op['x-torq-token-scope']) {
      notes.push(`**Scoped API token:** accepts \`apiToken\` with scope \`${op['x-torq-token-scope']}\`.`);
    }
    if (op['x-torq-permission']) {
      notes.push(`**Permission:** \`${op['x-torq-permission']}\``);
    }
    if (op['x-torq-see']) {
      notes.push(`**Area visibility:** \`${op['x-torq-see']}\``);
    }
    if (Array.isArray(op['x-torq-error-codes']) && op['x-torq-error-codes'].length > 0) {
      notes.push(`**Operation error codes:** ${op['x-torq-error-codes'].map((c) => `\`${c}\``).join(', ')}`);
    }
    if (typeof op.description === 'string') {
      // Placeholders such as <title> would be parsed as JSX in the generated MDX.
      op.description = op.description.replaceAll('"', "'").replace(/<([a-z][^<>`]*)>/g, '[$1]');
    }
    if (notes.length > 0) {
      const existing = typeof op.description === 'string' && op.description.trim() ? `${op.description.trim()}\n\n` : '';
      op.description = `${existing}${notes.join('  \n')}`;
    }
  }
}

fs.writeFileSync(preparedPath, yaml.dump(doc, {lineWidth: 120, noRefs: true}), 'utf8');
console.log(`Prepared OpenAPI spec written to ${path.relative(root, preparedPath)}`);

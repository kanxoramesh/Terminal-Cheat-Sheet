import { readFileSync, writeFileSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const dataFile = resolve(__dirname, '../public/commands.json');
const data = JSON.parse(readFileSync(dataFile, 'utf8'));

const newCmd = {
  id: 'systemctl-list-unit-files',
  category: 'System Administration',
  subcategory: 'Services',
  title: 'List Enabled Unit Files',
  command: {
    windows: 'Get-Service | Where-Object {$_.StartType -eq "Automatic"}',
    mac: 'systemctl list-unit-files --state=enabled',
    linux: 'systemctl list-unit-files --state=enabled'
  },
  descriptionShort: 'Show all unit files that are enabled to start on boot.',
  descriptionLong: 'Lists all systemd unit files filtered by their enablement state. --state=enabled shows only units configured to start at boot. Other states include disabled, static, masked, and indirect. Useful for auditing which services auto-start after a reboot.',
  searchKeywords: ['systemctl list-unit-files','enabled services','boot services','enabled units','list enabled','unit files','autostart services'],
  intentKeywords: ['what services start on boot','list enabled services','show enabled units','audit boot services'],
  flags: [
    { flag: '--state=enabled',  description: 'Show only enabled units (will start at boot)' },
    { flag: '--state=disabled', description: 'Show only disabled units' },
    { flag: '--state=masked',   description: 'Show masked (completely blocked) units' },
    { flag: '--type=service',   description: 'Filter to service units only' }
  ],
  variants: [
    'systemctl list-unit-files',
    'systemctl list-unit-files --state=enabled',
    'systemctl list-unit-files --type=service --state=enabled'
  ],
  examples: [
    {
      scenario: 'Audit which services are set to start on boot',
      commandLine: 'systemctl list-unit-files --state=enabled',
      expectedOutputOrEffect: 'Lists all unit files with state "enabled", e.g. nginx.service enabled',
      notes: 'Combine with grep: systemctl list-unit-files --state=enabled | grep nginx'
    },
    {
      scenario: 'Show all service unit files regardless of state',
      commandLine: 'systemctl list-unit-files --type=service',
      expectedOutputOrEffect: 'Full table of service units with their enabled/disabled/masked state.',
      notes: 'Useful for a complete picture before enabling or disabling services.'
    }
  ],
  relatedCommands: ['systemctl-enable-service','systemctl-disable-service','systemctl-list-services','systemctl-list-failed']
};

const ids = new Set(data.map(c => c.id));
if (ids.has(newCmd.id)) {
  console.log('Already exists, skipping.');
} else {
  data.push(newCmd);
  writeFileSync(dataFile, JSON.stringify(data, null, 2));
  console.log(`Added. Total: ${data.length}`);
}

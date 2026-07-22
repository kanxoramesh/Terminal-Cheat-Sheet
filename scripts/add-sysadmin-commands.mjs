import { readFileSync, writeFileSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const dataFile = resolve(__dirname, '../public/commands.json');
const existing = JSON.parse(readFileSync(dataFile, 'utf8'));

const commands = [
  {
    id: 'systemctl-daemon-reload',
    category: 'System Administration',
    subcategory: 'Services',
    title: 'Reload Systemd Configuration',
    command: { windows: 'N/A', mac: 'sudo systemctl daemon-reload', linux: 'sudo systemctl daemon-reload' },
    descriptionShort: 'Reload systemd after modifying service unit files.',
    descriptionLong: 'Forces systemd to re-read all unit files from disk. Required whenever a .service file is added or updated.',
    searchKeywords: ['systemctl','daemon-reload','reload systemd','unit file','service file'],
    intentKeywords: ['reload systemd','apply service file changes','update unit file'],
    flags: [],
    examples: [
      { scenario: 'Apply changes after editing a .service file',
        commandLine: 'sudo systemctl daemon-reload',
        expectedOutputOrEffect: 'systemd re-reads all unit files; no output on success.',
        notes: 'Always run this after creating or modifying a .service file.' }
    ],
    relatedCommands: ['systemctl-restart-service','systemctl-enable-service','systemctl-delete-service']
  },
  {
    id: 'systemctl-restart-service',
    category: 'System Administration',
    subcategory: 'Services',
    title: 'Restart a Service',
    command: { windows: 'Restart-Service <ServiceName>', mac: 'sudo systemctl restart <service-name>', linux: 'sudo systemctl restart <service-name>' },
    descriptionShort: 'Restart a service to apply configuration changes.',
    descriptionLong: 'Stops then immediately starts a systemd service. Use after editing service configuration files to pick up the new settings.',
    searchKeywords: ['systemctl restart','restart service','reload service','apply config'],
    intentKeywords: ['restart a service','apply service config changes'],
    flags: [],
    examples: [
      { scenario: 'Restart Nginx after a config update',
        commandLine: 'sudo systemctl restart nginx',
        expectedOutputOrEffect: 'Nginx stops and starts again with the new configuration.',
        notes: 'Use reload instead of restart if the service supports it to avoid dropping connections.' }
    ],
    relatedCommands: ['systemctl-stop-service','systemctl-start-service','systemctl-status-service']
  },
  {
    id: 'systemctl-start-service',
    category: 'System Administration',
    subcategory: 'Services',
    title: 'Start a Service',
    command: { windows: 'Start-Service <ServiceName>', mac: 'sudo systemctl start <service-name>', linux: 'sudo systemctl start <service-name>' },
    descriptionShort: 'Start a stopped service.',
    descriptionLong: 'Starts a systemd service immediately without waiting for the next reboot. The service must already be enabled or have a valid unit file.',
    searchKeywords: ['systemctl start','start service','launch service','run service'],
    intentKeywords: ['start a service','run a systemd service'],
    flags: [],
    examples: [
      { scenario: 'Start a custom application service',
        commandLine: 'sudo systemctl start myapp.service',
        expectedOutputOrEffect: 'The service starts immediately.',
        notes: 'Check status afterward: systemctl status myapp.service' }
    ],
    relatedCommands: ['systemctl-stop-service','systemctl-status-service','systemctl-enable-service']
  },
  {
    id: 'systemctl-stop-service',
    category: 'System Administration',
    subcategory: 'Services',
    title: 'Stop a Service',
    command: { windows: 'Stop-Service <ServiceName>', mac: 'sudo systemctl stop <service-name>', linux: 'sudo systemctl stop <service-name>' },
    descriptionShort: 'Stop a running service.',
    descriptionLong: 'Gracefully stops a running systemd service. The service remains installed and enabled; it will start again on next boot unless disabled.',
    searchKeywords: ['systemctl stop','stop service','shutdown service'],
    intentKeywords: ['stop a running service','shutdown systemd service'],
    flags: [],
    examples: [
      { scenario: 'Stop a database service for maintenance',
        commandLine: 'sudo systemctl stop postgresql',
        expectedOutputOrEffect: 'PostgreSQL shuts down gracefully.',
        notes: 'The service will restart at next boot if it is enabled.' }
    ],
    relatedCommands: ['systemctl-start-service','systemctl-disable-service','systemctl-status-service']
  },
  {
    id: 'systemctl-status-service',
    category: 'System Administration',
    subcategory: 'Services',
    title: 'Check Service Status',
    command: { windows: 'Get-Service <ServiceName>', mac: 'sudo systemctl status <service-name>', linux: 'sudo systemctl status <service-name>' },
    descriptionShort: 'Display the current state of a service.',
    descriptionLong: 'Shows whether a service is active, inactive, or failed, its PID, uptime, and the most recent journal log lines. The first thing to run when diagnosing a service issue.',
    searchKeywords: ['systemctl status','service status','check service','is service running'],
    intentKeywords: ['check if a service is running','service health','why did service fail'],
    flags: [],
    examples: [
      { scenario: 'Check if Nginx is running after a config change',
        commandLine: 'sudo systemctl status nginx',
        expectedOutputOrEffect: 'Shows "active (running)" in green, or an error with recent log lines.',
        notes: 'Exit code 0 = active; non-zero = not running.' }
    ],
    relatedCommands: ['systemctl-restart-service','journalctl-service-logs','systemctl-list-failed']
  },
  {
    id: 'systemctl-enable-service',
    category: 'System Administration',
    subcategory: 'Services',
    title: 'Enable Service on Boot',
    command: { windows: 'Set-Service -StartupType Automatic', mac: 'sudo systemctl enable <service-name>', linux: 'sudo systemctl enable <service-name>' },
    descriptionShort: 'Configure a service to start automatically when the system boots.',
    descriptionLong: 'Creates the necessary symlinks so that the service starts automatically after every reboot. Does not start the service immediately — use --now to start it at the same time.',
    searchKeywords: ['systemctl enable','enable service','autostart service','service on boot','startup service'],
    intentKeywords: ['enable service on boot','autostart service','start service at boot'],
    flags: [
      { flag: '--now', description: 'Enable and immediately start the service in one step' }
    ],
    examples: [
      { scenario: 'Enable and start a service in one command',
        commandLine: 'sudo systemctl enable --now myapp.service',
        expectedOutputOrEffect: 'Creates boot symlinks and starts the service immediately.',
        notes: '--now is shorthand for enable + start together.' }
    ],
    relatedCommands: ['systemctl-start-service','systemctl-disable-service','systemctl-daemon-reload']
  },
  {
    id: 'systemctl-disable-service',
    category: 'System Administration',
    subcategory: 'Services',
    title: 'Disable Service on Boot',
    command: { windows: 'Set-Service -StartupType Disabled', mac: 'sudo systemctl disable <service-name>', linux: 'sudo systemctl disable <service-name>' },
    descriptionShort: 'Prevent a service from starting automatically.',
    descriptionLong: 'Removes the boot-time symlinks so the service is not started during boot. Does not stop the service if it is currently running.',
    searchKeywords: ['systemctl disable','disable service','remove autostart','disable boot service'],
    intentKeywords: ['disable service on boot','stop service from auto starting','remove service from startup'],
    flags: [],
    examples: [
      { scenario: 'Disable a service without stopping it now',
        commandLine: 'sudo systemctl disable nginx',
        expectedOutputOrEffect: 'Removes boot symlinks; Nginx keeps running until next reboot or explicit stop.',
        notes: 'Run systemctl stop as well if you also want it stopped now.' }
    ],
    relatedCommands: ['systemctl-enable-service','systemctl-stop-service']
  },
  {
    id: 'systemctl-list-services',
    category: 'System Administration',
    subcategory: 'Services',
    title: 'List Running Services',
    command: { windows: 'Get-Service', mac: 'systemctl list-units --type=service', linux: 'systemctl list-units --type=service' },
    descriptionShort: 'List all currently loaded services.',
    descriptionLong: 'Displays all active and loaded systemd service units, their state, sub-state, and description. Add --all to include inactive/dead units.',
    searchKeywords: ['systemctl list-units','list services','show services','running services','all services'],
    intentKeywords: ['list all services','show running services','what services are running'],
    flags: [
      { flag: '--all', description: 'Include inactive and dead units' },
      { flag: '--state=failed', description: 'Filter to only failed units' }
    ],
    examples: [
      { scenario: 'List all loaded services with their state',
        commandLine: 'systemctl list-units --type=service --all',
        expectedOutputOrEffect: 'Table of all services including inactive ones.',
        notes: 'Pipe to grep to filter: systemctl list-units --type=service | grep nginx' }
    ],
    relatedCommands: ['systemctl-list-failed','systemctl-status-service']
  },
  {
    id: 'systemctl-list-failed',
    category: 'System Administration',
    subcategory: 'Services',
    title: 'List Failed Services',
    command: { windows: "Get-Service | Where-Object {$_.Status -eq 'Stopped'}", mac: 'systemctl --failed', linux: 'systemctl --failed' },
    descriptionShort: 'Show all services that have failed.',
    descriptionLong: 'Displays only the service units currently in a "failed" state. Useful for quick post-boot diagnostics or after a system restart to spot anything that did not come up correctly.',
    searchKeywords: ['systemctl --failed','failed services','broken services','service errors','failed units'],
    intentKeywords: ['find failed services','what services failed','broken service after reboot'],
    flags: [],
    examples: [
      { scenario: 'Check for any failed services after a reboot',
        commandLine: 'systemctl --failed',
        expectedOutputOrEffect: 'Lists any units in "failed" state with their description.',
        notes: 'Follow up with journalctl -u <service> to see why it failed.' }
    ],
    relatedCommands: ['systemctl-status-service','journalctl-service-logs']
  },
  {
    id: 'journalctl-service-logs',
    category: 'System Administration',
    subcategory: 'Logging',
    title: 'View Service Logs',
    command: { windows: 'N/A', mac: 'journalctl -u <service-name> -f', linux: 'journalctl -u <service-name> -f' },
    descriptionShort: 'Tail logs for a specific service.',
    descriptionLong: 'Streams real-time logs for a specific systemd-managed service, helping diagnose startup and runtime issues. Use -n to limit the number of past lines shown before following.',
    searchKeywords: ['journalctl','service logs','follow logs','tail service logs','systemd logs'],
    intentKeywords: ['view service logs','tail service logs','see why service failed'],
    flags: [
      { flag: '-u <service>', description: 'Filter to a specific service unit' },
      { flag: '-f', description: 'Follow log output in real time' },
      { flag: '-n <N>', description: 'Show last N lines before following' },
      { flag: '--since "1 hour ago"', description: 'Show only logs from the past hour' }
    ],
    examples: [
      { scenario: 'Tail the last 50 lines of a service log and follow',
        commandLine: 'journalctl -u nginx -n 50 -f',
        expectedOutputOrEffect: 'Prints last 50 Nginx log entries then streams new ones live.',
        notes: 'Ctrl+C to stop following.' },
      { scenario: 'View all logs since last boot',
        commandLine: 'journalctl -u myapp -b',
        expectedOutputOrEffect: 'Shows all log entries for myapp since the last system boot.',
        notes: '-b filters to the current boot.' }
    ],
    relatedCommands: ['systemctl-status-service','systemctl-list-failed']
  },
  {
    id: 'systemctl-reload-service',
    category: 'System Administration',
    subcategory: 'Services',
    title: 'Reload a Service',
    command: { windows: 'N/A', mac: 'sudo systemctl reload <service-name>', linux: 'sudo systemctl reload <service-name>' },
    descriptionShort: 'Reload service configuration without restarting the process.',
    descriptionLong: 'Sends a signal to the service process to re-read its configuration files without stopping it. Only works for services that support live reloading (e.g. Nginx, Apache). Falls back to restart if not supported.',
    searchKeywords: ['systemctl reload','reload config','reload nginx','live reload','no-downtime reload'],
    intentKeywords: ['reload nginx config','reload service without restart','zero downtime config reload'],
    flags: [],
    examples: [
      { scenario: 'Reload Nginx after updating a virtual host',
        commandLine: 'sudo systemctl reload nginx',
        expectedOutputOrEffect: 'Nginx re-reads nginx.conf without dropping existing connections.',
        notes: 'Always run nginx -t first to validate the config before reloading.' }
    ],
    relatedCommands: ['systemctl-restart-service','systemctl-daemon-reload']
  },
  {
    id: 'systemctl-reboot',
    category: 'System Administration',
    subcategory: 'System',
    title: 'Reboot the System',
    command: { windows: 'shutdown /r /t 0', mac: 'sudo reboot', linux: 'sudo reboot' },
    descriptionShort: 'Restart the VM or machine.',
    descriptionLong: 'Performs a full system reboot, shutting down all services and the kernel cleanly before restarting. All enabled services will restart automatically on boot.',
    searchKeywords: ['reboot','restart system','restart vm','shutdown -r','system restart'],
    intentKeywords: ['reboot the server','restart the machine','restart the vm'],
    flags: [],
    examples: [
      { scenario: 'Reboot a Linux server after OS updates',
        commandLine: 'sudo reboot',
        expectedOutputOrEffect: 'System shuts down cleanly and restarts.',
        notes: 'Wait 30–60 seconds then reconnect via SSH. Use systemctl --failed after boot to verify all services came back.' }
    ],
    relatedCommands: ['systemctl-list-failed','systemctl-enable-service']
  },
  {
    id: 'systemctl-delete-service',
    category: 'System Administration',
    subcategory: 'Services',
    title: 'Delete a Service',
    command: {
      windows: 'sc delete <ServiceName>',
      mac: 'sudo systemctl disable <service-name> && sudo rm /etc/systemd/system/<service-name>.service',
      linux: 'sudo systemctl disable <service-name> && sudo rm /etc/systemd/system/<service-name>.service'
    },
    descriptionShort: 'Remove a systemd service from the system permanently.',
    descriptionLong: 'Disables the service so it no longer starts at boot, removes the associated service unit file, and reloads systemd to reflect the changes. Use this when a service is no longer needed or has been replaced.',
    searchKeywords: ['delete service','remove service','delete systemd service','remove service file','uninstall service','rm service'],
    intentKeywords: ['delete my service','remove systemd service','uninstall a service','remove startup service'],
    flags: [],
    variants: ['systemctl disable','rm service file','sc delete'],
    examples: [
      { scenario: 'Remove a custom Docker Compose service',
        commandLine: 'sudo systemctl stop docker-compose-app.service && sudo systemctl disable docker-compose-app.service && sudo rm /etc/systemd/system/docker-compose-app.service && sudo systemctl daemon-reload',
        expectedOutputOrEffect: 'The service is stopped, removed from startup, deleted from disk, and no longer recognized by systemd.',
        notes: "Always run 'daemon-reload' after deleting a service file." }
    ],
    relatedCommands: ['systemctl-stop-service','systemctl-disable-service','systemctl-daemon-reload','systemctl-status-service']
  }
];

// Remove any existing commands with these IDs, then append
const ids = new Set(commands.map(c => c.id));
const filtered = existing.filter(c => !ids.has(c.id));
const merged = [...filtered, ...commands];

writeFileSync(dataFile, JSON.stringify(merged, null, 2));
console.log(`Done. Added ${commands.length} System Administration commands. Total: ${merged.length}`);

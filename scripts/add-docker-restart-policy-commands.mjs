import { readFileSync, writeFileSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const dataFile = resolve(__dirname, '../public/commands.json');
const existing = JSON.parse(readFileSync(dataFile, 'utf8'));

const commands = [
  {
    id: 'docker_inspect_restart_policy_grep',
    command: {
      windows: 'docker inspect <container> | findstr RestartPolicy',
      mac: 'docker inspect <container> | grep -A 5 RestartPolicy',
      linux: 'docker inspect <container> | grep -A 5 RestartPolicy'
    },
    title: 'Inspect restart policy (grep view)',
    descriptionShort: 'Quickly view a container restart policy from docker inspect output.',
    descriptionLong: 'Shows the RestartPolicy section from container metadata. This is a quick troubleshooting view to confirm whether a container is configured with no/always/unless-stopped/on-failure.',
    searchKeywords: [
      'docker inspect restart policy',
      'grep restartpolicy',
      'container restart settings',
      'docker inspect grep'
    ],
    intentKeywords: [
      'check restart policy of a container',
      'see if container auto restarts',
      'inspect restart config'
    ],
    category: 'Docker',
    subcategory: 'Docker commands',
    variants: [
      'docker inspect clickhouse-signetic | grep -A 5 RestartPolicy',
      'docker inspect <container> | grep -A 5 RestartPolicy'
    ],
    examples: [
      {
        scenario: 'Verify restart behavior for a production container',
        commandLine: 'docker inspect clickhouse-signetic | grep -A 5 RestartPolicy',
        expectedOutputOrEffect: 'Shows Name and MaximumRetryCount under RestartPolicy block.',
        notes: 'Good quick check when services do not come back after reboot.'
      }
    ],
    flags: [
      {
        flag: '-A 5',
        meaning: 'Show 5 lines after the match so the full RestartPolicy block is visible'
      }
    ],
    relatedCommands: [
      'docker_inspect',
      'docker_run_restart_policy',
      'docker_update_restart_policy'
    ]
  },
  {
    id: 'docker_inspect_restart_policy_jq',
    command: {
      windows: 'docker inspect <container> --format "{{json .HostConfig.RestartPolicy}}"',
      mac: 'docker inspect <container> --format "{{json .HostConfig.RestartPolicy}}"',
      linux: 'docker inspect <container> --format "{{json .HostConfig.RestartPolicy}}"'
    },
    title: 'Inspect restart policy (structured output)',
    descriptionShort: 'Extract only restart policy as JSON using docker inspect --format.',
    descriptionLong: 'Returns only the restart policy object without the rest of the inspect output, making scripts and audits easier.',
    searchKeywords: [
      'docker inspect format restartpolicy',
      'hostconfig restartpolicy',
      'docker restart policy json'
    ],
    intentKeywords: [
      'get restart policy as json',
      'script docker restart policy check'
    ],
    category: 'Docker',
    subcategory: 'Docker commands',
    variants: [
      'docker inspect --format "{{json .HostConfig.RestartPolicy}}" <container>',
      'docker inspect <container> | jq ".[0].HostConfig.RestartPolicy"'
    ],
    examples: [
      {
        scenario: 'Get machine-readable restart policy for automation',
        commandLine: 'docker inspect --format "{{json .HostConfig.RestartPolicy}}" clickhouse-signetic',
        expectedOutputOrEffect: '{"Name":"unless-stopped","MaximumRetryCount":0}',
        notes: 'Useful in scripts because output is a single JSON object.'
      }
    ],
    flags: [
      {
        flag: '--format',
        meaning: 'Use Go template to output only selected fields'
      }
    ],
    relatedCommands: [
      'docker_inspect',
      'docker_inspect_restart_policy_grep'
    ]
  },
  {
    id: 'docker_update_restart_policy',
    command: {
      windows: 'docker update --restart=unless-stopped <container>',
      mac: 'docker update --restart=unless-stopped <container>',
      linux: 'docker update --restart=unless-stopped <container>'
    },
    title: 'Update restart policy on existing container',
    descriptionShort: 'Change restart policy without recreating the container.',
    descriptionLong: 'Applies a restart policy to an already-created container. Useful when you forgot --restart during docker run.',
    searchKeywords: [
      'docker update restart',
      'change restart policy',
      'docker update --restart',
      'existing container restart policy'
    ],
    intentKeywords: [
      'set restart policy on existing container',
      'fix container auto restart'
    ],
    category: 'Docker',
    subcategory: 'Docker commands',
    variants: [
      'docker update --restart=always <container>',
      'docker update --restart=unless-stopped <container>',
      'docker update --restart=on-failure:3 <container>'
    ],
    examples: [
      {
        scenario: 'Enable auto-restart on a running DB container',
        commandLine: 'docker update --restart=unless-stopped clickhouse-signetic',
        expectedOutputOrEffect: 'Container restart policy is updated immediately.',
        notes: 'Confirm with docker inspect after updating.'
      }
    ],
    flags: [
      {
        flag: '--restart=always',
        meaning: 'Always restart container when it exits'
      },
      {
        flag: '--restart=unless-stopped',
        meaning: 'Restart unless it was manually stopped'
      },
      {
        flag: '--restart=on-failure:<N>',
        meaning: 'Restart up to N times on non-zero exit code'
      }
    ],
    relatedCommands: [
      'docker_run_restart_policy',
      'docker_inspect_restart_policy_grep',
      'docker_stop',
      'docker_start'
    ]
  },
  {
    id: 'docker_compose_restart_policy_check',
    command: {
      windows: 'docker compose config | findstr /I restart',
      mac: 'docker compose config | grep -i restart',
      linux: 'docker compose config | grep -i restart'
    },
    title: 'Check restart policy in Compose config',
    descriptionShort: 'Verify restart directives from docker-compose.yml.',
    descriptionLong: 'Renders the final merged Compose config and filters restart lines to confirm effective restart behavior per service.',
    searchKeywords: [
      'docker compose restart policy',
      'compose config restart',
      'docker-compose restart check'
    ],
    intentKeywords: [
      'verify compose restart policy',
      'check restart settings in compose'
    ],
    category: 'Docker',
    subcategory: 'Docker Compose',
    variants: [
      'docker compose config | grep -i restart',
      'docker compose config --services'
    ],
    examples: [
      {
        scenario: 'Validate restart settings before deployment',
        commandLine: 'docker compose config | grep -i restart',
        expectedOutputOrEffect: 'Outputs restart lines (e.g., restart: unless-stopped) for defined services.',
        notes: 'Use this to catch missing restart policies before running compose up.'
      }
    ],
    flags: [],
    relatedCommands: [
      'docker_compose_up',
      'docker_run_restart_policy',
      'docker_inspect_restart_policy_grep'
    ]
  }
];

const ids = new Set(commands.map(c => c.id));
const filtered = existing.filter(c => !ids.has(c.id));
const merged = [...filtered, ...commands];

writeFileSync(dataFile, JSON.stringify(merged, null, 2));
console.log(`Done. Added/updated ${commands.length} Docker restart-policy commands. Total: ${merged.length}`);

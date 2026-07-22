import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const filePath = path.join(__dirname, '..', 'public', 'commands.json');

const NEW_COMMANDS = [

  {
    "id": "docker_run_detached",
    "command": { "windows": "docker run -d", "mac": "docker run -d", "linux": "docker run -d" },
    "title": "Run container in detached mode",
    "descriptionShort": "Start a container in the background without attaching to its output.",
    "descriptionLong": "The `-d` flag runs the container in detached mode — it starts the process and returns immediately, leaving the container running in the background. You can monitor it with `docker logs` or `docker ps`. Perfect for services and long-running processes.",
    "searchKeywords": ["docker run -d", "detached container", "background container", "run container background"],
    "intentKeywords": ["run a container in the background", "start a container without seeing its output"],
    "category": "Docker", "subcategory": "Docker run variations",
    "variants": ["docker run -d nginx", "docker run -d --name web nginx", "docker run -d -p 80:80 nginx"],
    "examples": [
      { "scenario": "Start nginx in the background on port 80", "commandLine": "docker run -d -p 80:80 --name web nginx", "expectedOutputOrEffect": "Returns a container ID immediately; nginx runs in background", "notes": "Check status with docker ps or docker logs web" }
    ],
    "flags": [{ "flag": "-d", "meaning": "Detached mode — run in background" }],
    "relatedCommands": ["docker_run", "docker_ps", "docker_logs"]
  },

  {
    "id": "docker_run_interactive",
    "command": { "windows": "docker run -it", "mac": "docker run -it", "linux": "docker run -it" },
    "title": "Run container interactively with terminal",
    "descriptionShort": "Start a container and attach an interactive terminal for immediate shell access.",
    "descriptionLong": "`-i` (interactive) keeps stdin open even if not attached; `-t` allocates a pseudo-TTY. Together `-it` gives you an interactive shell inside the container. Exit with `exit` or Ctrl+D. Essential for debugging and one-off commands.",
    "searchKeywords": ["docker run -it", "interactive container", "bash docker", "shell docker", "docker bash"],
    "intentKeywords": ["get a shell inside a docker container", "debug a container interactively"],
    "category": "Docker", "subcategory": "Docker run variations",
    "variants": [
      "docker run -it ubuntu bash",
      "docker run -it alpine sh",
      "docker run -it --rm ubuntu bash (remove after exit)"
    ],
    "examples": [
      { "scenario": "Explore a freshly built image interactively", "commandLine": "docker run -it myimage bash", "expectedOutputOrEffect": "Opens a bash shell inside the container; type commands and see output live", "notes": "Use exit or Ctrl+D to quit. Add --rm to auto-delete the container on exit." }
    ],
    "flags": [
      { "flag": "-i", "meaning": "Interactive — keep stdin open" },
      { "flag": "-t", "meaning": "Allocate a pseudo-terminal (TTY)" }
    ],
    "relatedCommands": ["docker_run", "docker_exec", "docker_run_detached"]
  },

  {
    "id": "docker_run_named",
    "command": { "windows": "docker run --name", "mac": "docker run --name", "linux": "docker run --name" },
    "title": "Run container with a custom name",
    "descriptionShort": "Assign a memorable name to a container instead of using its auto-generated ID.",
    "descriptionLong": "By default, Docker assigns a random name to each container. The `--name` flag lets you specify a custom name. Names make it easy to reference the container in other commands (`docker exec <name>`, `docker logs <name>`). Container names must be unique on the host.",
    "searchKeywords": ["docker run --name", "named container", "container name", "docker container name"],
    "intentKeywords": ["give a container a specific name", "start a container with a custom name"],
    "category": "Docker", "subcategory": "Docker run variations",
    "variants": [
      "docker run --name web nginx",
      "docker run -d --name api -p 3000:3000 myapp",
      "docker run --name db -e POSTGRES_PASSWORD=secret postgres"
    ],
    "examples": [
      { "scenario": "Start a postgres container with a memorable name", "commandLine": "docker run -d --name postgres_db -e POSTGRES_PASSWORD=mypassword postgres", "expectedOutputOrEffect": "Container starts with the name 'postgres_db' (instead of 'epic_darwin' or similar)", "notes": "Reference it in other commands: docker exec postgres_db psql -U postgres" }
    ],
    "flags": [{ "flag": "--name <name>", "meaning": "Assign a custom name to the container" }],
    "relatedCommands": ["docker_run", "docker_exec", "docker_ps"]
  },

  {
    "id": "docker_run_ports",
    "command": { "windows": "docker run -p", "mac": "docker run -p", "linux": "docker run -p" },
    "title": "Run container with port mapping",
    "descriptionShort": "Map a port on the host machine to a port inside the container.",
    "descriptionLong": "`-p <hostPort>:<containerPort>` creates a mapping from a port on the host to a port inside the container. Traffic to localhost:<hostPort> is forwarded into the container. Multiple `-p` flags map multiple ports. Use `docker port <container>` to see all active mappings.",
    "searchKeywords": ["docker run -p", "port mapping", "docker port forward", "expose port", "docker -p 8080:80"],
    "intentKeywords": ["run a container on a specific port", "map host port to container port"],
    "category": "Docker", "subcategory": "Docker run variations",
    "variants": [
      "docker run -p 8080:80 nginx",
      "docker run -p 3000:3000 myapp",
      "docker run -p 5432:5432 -p 8080:8080 app",
      "docker run -p 127.0.0.1:8080:80 nginx (localhost only)"
    ],
    "examples": [
      { "scenario": "Start nginx and access it on localhost:8080", "commandLine": "docker run -d -p 8080:80 --name web nginx", "expectedOutputOrEffect": "nginx listens on port 80 inside the container; you access it at http://localhost:8080", "notes": "Multiple -p flags map multiple ports." }
    ],
    "flags": [
      { "flag": "-p <hostPort>:<containerPort>", "meaning": "Map host port to container port" },
      { "flag": "-p <containerPort>", "meaning": "Let Docker pick a random host port" }
    ],
    "relatedCommands": ["docker_run", "docker_port_info"]
  },

  {
    "id": "docker_run_random_ports",
    "command": { "windows": "docker run -P", "mac": "docker run -P", "linux": "docker run -P" },
    "title": "Run container with random port mapping",
    "descriptionShort": "Let Docker automatically map all exposed ports to random host ports.",
    "descriptionLong": "The `-P` (capital P) flag automatically exposes every port the image declares (EXPOSE in the Dockerfile) to a random port on the host. Use `docker port <container>` or `docker ps` to see the mappings. Less precise than `-p` but useful for quick testing.",
    "searchKeywords": ["docker run -P", "random ports", "auto port mapping", "expose all ports"],
    "intentKeywords": ["run a container with random port mapping", "let docker pick the host port automatically"],
    "category": "Docker", "subcategory": "Docker run variations",
    "variants": ["docker run -d -P nginx", "docker run -P myimage"],
    "examples": [
      { "scenario": "Start nginx and let Docker pick the host port", "commandLine": "docker run -d -P --name web nginx\ndocker port web", "expectedOutputOrEffect": "nginx is accessible on a random port like 32768 or 32769", "notes": "Check docker ps or docker port to see which port was assigned." }
    ],
    "flags": [{ "flag": "-P", "meaning": "Publish all exposed ports to random host ports" }],
    "relatedCommands": ["docker_run_ports", "docker_port_info"]
  },

  {
    "id": "docker_run_volumes",
    "command": { "windows": "docker run -v", "mac": "docker run -v", "linux": "docker run -v" },
    "title": "Run container with volume mounting",
    "descriptionShort": "Persist data using bind mounts or named volumes.",
    "descriptionLong": "`-v` mounts a directory or named volume into the container. Two forms: `-v /host/path:/container/path` (bind mount — direct host directory) or `-v myvolume:/container/path` (named volume — Docker-managed). Multiple `-v` flags mount multiple volumes. Data persists even after the container stops.",
    "searchKeywords": ["docker run -v", "volume mount", "bind mount", "named volume", "docker storage", "persist data"],
    "intentKeywords": ["mount a directory into a container", "persist data in a docker container", "share files with a container"],
    "category": "Docker", "subcategory": "Docker run variations",
    "variants": [
      "docker run -v /host:/container nginx",
      "docker run -v myvolume:/data postgres",
      "docker run -v ~/code:/app -it mydev bash (development)"
    ],
    "examples": [
      { "scenario": "Mount local code directory into a development container", "commandLine": "docker run -it -v ~/myapp:/app mydevimage bash", "expectedOutputOrEffect": "Changes made in /app inside the container are visible in ~/myapp on the host", "notes": "Bind mounts are great for development; named volumes for production data persistence." },
      { "scenario": "Mount a named volume for database data", "commandLine": "docker run -d --name postgres -v pgdata:/var/lib/postgresql/data postgres", "expectedOutputOrEffect": "Postgres data is stored in the Docker-managed volume 'pgdata'", "notes": "Use docker volume ls to see all volumes." }
    ],
    "flags": [
      { "flag": "-v <path>:<path>", "meaning": "Bind mount: attach a host directory" },
      { "flag": "-v <name>:<path>", "meaning": "Named volume: Docker-managed persistent storage" },
      { "flag": "-v <path>:<path>:ro", "meaning": "Read-only mount" }
    ],
    "relatedCommands": ["docker_volumes", "docker_run"]
  },

  {
    "id": "docker_run_environment",
    "command": { "windows": "docker run -e", "mac": "docker run -e", "linux": "docker run -e" },
    "title": "Run container with environment variables",
    "descriptionShort": "Pass environment variables into the container at runtime.",
    "descriptionLong": "`-e KEY=VALUE` sets an environment variable inside the container. Multiple `-e` flags set multiple variables. These are passed to the running process and can be inspected with `docker exec <container> env`. Use `-e` for secrets at runtime or `--env-file` to load from a file.",
    "searchKeywords": ["docker run -e", "environment variable", "docker env", "NODE_ENV", "DATABASE_URL"],
    "intentKeywords": ["set an environment variable in a container", "pass config to a container at runtime"],
    "category": "Docker", "subcategory": "Docker run variations",
    "variants": [
      "docker run -e NODE_ENV=prod node",
      "docker run -e DATABASE_URL=postgres://... app",
      "docker run -e VAR1=val1 -e VAR2=val2 myimage"
    ],
    "examples": [
      { "scenario": "Run a Node.js app with production environment variables", "commandLine": "docker run -d -e NODE_ENV=production -e PORT=3000 -p 3000:3000 myapp", "expectedOutputOrEffect": "App reads NODE_ENV=production and PORT=3000 from its environment", "notes": "For multiple variables, use multiple -e flags. Never pass secrets via -e in production (use --env-file or secrets)." }
    ],
    "flags": [
      { "flag": "-e <KEY=VALUE>", "meaning": "Set a single environment variable" },
      { "flag": "-e <KEY>", "meaning": "Pass the value from the host's environment (if set)" }
    ],
    "relatedCommands": ["docker_run_env_file", "docker_exec"]
  },

  {
    "id": "docker_run_env_file",
    "command": { "windows": "docker run --env-file", "mac": "docker run --env-file", "linux": "docker run --env-file" },
    "title": "Run container with environment from file",
    "descriptionShort": "Load all environment variables from a file instead of specifying each one.",
    "descriptionLong": "`--env-file <file>` reads a file with KEY=VALUE pairs (one per line, lines starting with # are comments) and sets them all as environment variables in the container. Much cleaner than multiple `-e` flags for complex configs. Does not expand variables from the host shell.",
    "searchKeywords": ["docker run --env-file", "env file", ".env file", "load environment", "docker .env"],
    "intentKeywords": ["load environment variables from a file into a container", "use .env file with docker"],
    "category": "Docker", "subcategory": "Docker run variations",
    "variants": [
      "docker run --env-file .env myapp",
      "docker run -d --env-file ./config/.prod.env -p 3000:3000 app"
    ],
    "examples": [
      { "scenario": "Run an app with environment loaded from .env file", "commandLine": "docker run -d --env-file .env --name app -p 3000:3000 myapp", "expectedOutputOrEffect": "All KEY=VALUE pairs from .env are available as environment variables inside the container", "notes": "File format: KEY=value (one per line, # for comments). Handy for keeping secrets out of docker run commands." }
    ],
    "flags": [
      { "flag": "--env-file <file>", "meaning": "Load environment variables from a file" }
    ],
    "relatedCommands": ["docker_run_environment", "docker_run"]
  },

  {
    "id": "docker_port_info",
    "command": { "windows": "docker port", "mac": "docker port", "linux": "docker port" },
    "title": "Show port mappings of a container",
    "descriptionShort": "List which host ports are mapped to which container ports.",
    "descriptionLong": "`docker port <container>` shows all port mappings for a running container. Useful after running with `-P` (random ports) to see what port was assigned, or to verify mappings are correct.",
    "searchKeywords": ["docker port", "port mapping", "show ports", "docker port list"],
    "intentKeywords": ["see what port a container is running on", "check port mappings"],
    "category": "Docker", "subcategory": "Docker commands",
    "variants": ["docker port web", "docker port web 80"],
    "examples": [
      { "scenario": "Check which host port nginx was assigned after -P", "commandLine": "docker port web", "expectedOutputOrEffect": "80/tcp -> 0.0.0.0:32768", "notes": "Useful after running with -P to see the random port assignment." }
    ],
    "flags": [],
    "relatedCommands": ["docker_run_ports", "docker_ps"]
  },

  {
    "id": "docker_run_remove_after_exit",
    "command": { "windows": "docker run --rm", "mac": "docker run --rm", "linux": "docker run --rm" },
    "title": "Auto-remove container on exit",
    "descriptionShort": "Automatically delete the container when it stops.",
    "descriptionLong": "`--rm` tells Docker to automatically remove the container as soon as it exits or stops. Useful for one-off commands and testing to avoid accumulating stopped containers. Without `--rm`, you'd need to run `docker rm` manually.",
    "searchKeywords": ["docker run --rm", "remove container", "auto-delete container", "cleanup container"],
    "intentKeywords": ["run a temporary container that cleans itself up", "remove a container on exit automatically"],
    "category": "Docker", "subcategory": "Docker run variations",
    "variants": [
      "docker run --rm ubuntu echo 'hello'",
      "docker run -it --rm myimage bash",
      "docker run --rm -v /host:/container myimage command"
    ],
    "examples": [
      { "scenario": "Run a one-off test container that deletes itself on exit", "commandLine": "docker run --rm -it ubuntu bash", "expectedOutputOrEffect": "Opens bash inside an Ubuntu container; when you exit, the container is automatically deleted", "notes": "Great for keeping your system clean of test containers." }
    ],
    "flags": [{ "flag": "--rm", "meaning": "Automatically remove the container when it exits" }],
    "relatedCommands": ["docker_run", "docker_run_interactive"]
  },

  {
    "id": "docker_run_user",
    "command": { "windows": "docker run -u", "mac": "docker run -u", "linux": "docker run -u" },
    "title": "Run container as a specific user",
    "descriptionShort": "Specify which user the container process runs as (default is usually root).",
    "descriptionLong": "`-u <user>` or `-u <uid>:<gid>` sets the UID and/or GID of the running process. By default, containers run as root (UID 0), which is a security risk. Use `-u <uid>:<gid>` to run as an unprivileged user. Check `docker exec <container> id` to see the current user.",
    "searchKeywords": ["docker run -u", "container user", "run as user", "security privilege", "docker uid"],
    "intentKeywords": ["run a container as a non-root user", "set container process user for security"],
    "category": "Docker", "subcategory": "Docker run variations",
    "variants": [
      "docker run -u 1000 myimage",
      "docker run -u 1000:1000 myimage",
      "docker run -u nobody:nogroup app"
    ],
    "examples": [
      { "scenario": "Run a container as a non-root user for security", "commandLine": "docker run -d -u 1000:1000 --name app myapp", "expectedOutputOrEffect": "Process inside the container runs as UID 1000 GID 1000 (unprivileged)", "notes": "The user must exist in the container's /etc/passwd; most official images include 'nobody'." }
    ],
    "flags": [{ "flag": "-u <user>", "meaning": "Run as a specific user (name or UID)" }, { "flag": "-u <uid>:<gid>", "meaning": "Run as a specific UID:GID pair" }],
    "relatedCommands": ["docker_run"]
  },

  {
    "id": "docker_run_restart_policy",
    "command": { "windows": "docker run --restart", "mac": "docker run --restart", "linux": "docker run --restart" },
    "title": "Set container restart policy",
    "descriptionShort": "Automatically restart the container if it exits.",
    "descriptionLong": "`--restart=<policy>` tells Docker whether and when to restart a stopped container. Policies: `no` (default, don't restart), `always` (restart on any exit), `unless-stopped` (restart unless manually stopped), `on-failure:<N>` (restart up to N times on failure). Essential for long-running services.",
    "searchKeywords": ["docker run --restart", "restart policy", "auto restart", "container restart"],
    "intentKeywords": ["make a container restart automatically if it crashes", "set restart policy for a container"],
    "category": "Docker", "subcategory": "Docker run variations",
    "variants": [
      "docker run -d --restart=always nginx",
      "docker run -d --restart=unless-stopped myapp",
      "docker run -d --restart=on-failure:3 app"
    ],
    "examples": [
      { "scenario": "Run a service that automatically restarts on crash", "commandLine": "docker run -d --restart=unless-stopped --name nginx nginx", "expectedOutputOrEffect": "If nginx crashes, Docker automatically restarts it (unless you explicitly stop it)", "notes": "unless-stopped is safer than always for production — you keep control over stopping." }
    ],
    "flags": [
      { "flag": "--restart=no", "meaning": "Do not restart (default)" },
      { "flag": "--restart=always", "meaning": "Always restart on exit" },
      { "flag": "--restart=unless-stopped", "meaning": "Restart unless manually stopped" },
      { "flag": "--restart=on-failure:<N>", "meaning": "Restart up to N times if non-zero exit code" }
    ],
    "relatedCommands": ["docker_run", "systemctl"]
  },

  {
    "id": "docker_run_resource_limits",
    "command": { "windows": "docker run -m / --cpus", "mac": "docker run -m / --cpus", "linux": "docker run -m / --cpus" },
    "title": "Run container with resource limits",
    "descriptionShort": "Restrict memory and CPU usage of a container.",
    "descriptionLong": "`-m <bytes>` limits memory (e.g., 512m, 1g); `--cpus <N>` limits CPU shares (e.g., 0.5 for half a core). Prevents runaway containers from crashing the host. Use `docker stats` to monitor actual usage.",
    "searchKeywords": ["docker run -m", "memory limit", "cpu limit", "resource limit", "docker cpus", "docker memory"],
    "intentKeywords": ["limit memory usage of a container", "limit cpu usage of a container"],
    "category": "Docker", "subcategory": "Docker run variations",
    "variants": [
      "docker run -m 512m myapp",
      "docker run --cpus 1.5 myapp",
      "docker run -m 1g --cpus 2 database"
    ],
    "examples": [
      { "scenario": "Run a web app limited to 512MB memory and 1 CPU", "commandLine": "docker run -d -m 512m --cpus 1 --name webapp myapp", "expectedOutputOrEffect": "Container cannot use more than 512MB RAM or 1 CPU core", "notes": "Use docker stats to see current resource usage in real time." }
    ],
    "flags": [
      { "flag": "-m <bytes>", "meaning": "Memory limit (e.g., 512m, 1g, 2048)" },
      { "flag": "--cpus <N>", "meaning": "CPU limit as a number of cores (e.g., 0.5, 1, 2)" }
    ],
    "relatedCommands": ["docker_stats", "docker_run"]
  },

  {
    "id": "docker_run_network",
    "command": { "windows": "docker run --network", "mac": "docker run --network", "linux": "docker run --network" },
    "title": "Run container on a specific network",
    "descriptionShort": "Connect container to a Docker network for inter-container communication.",
    "descriptionLong": "By default, containers run on the 'bridge' network. Use `--network <name>` to connect to a custom network created with `docker network create`. Containers on the same custom network can reach each other by service name. Essential for multi-container setups.",
    "searchKeywords": ["docker run --network", "docker network", "container network", "docker compose network"],
    "intentKeywords": ["connect a container to a docker network", "enable container-to-container communication"],
    "category": "Docker", "subcategory": "Docker commands",
    "variants": [
      "docker run --network mynet --name app myapp",
      "docker run --network host nginx (use host network)",
      "docker run --network none (no network)"
    ],
    "examples": [
      { "scenario": "Run two containers on the same custom network so they can communicate", "commandLine": "docker network create mynet\ndocker run -d --network mynet --name api myapi\ndocker run -d --network mynet --name web mywebapp\n# Now web can reach api at http://api:3000", "expectedOutputOrEffect": "Containers on the same custom network can communicate by service name", "notes": "This is how docker-compose automatically connects services." }
    ],
    "flags": [
      { "flag": "--network <name>", "meaning": "Connect to a specific Docker network" },
      { "flag": "--network host", "meaning": "Use the host's network (no isolation)" },
      { "flag": "--network none", "meaning": "No network access" }
    ],
    "relatedCommands": ["docker_network", "docker_run"]
  }

];

async function main() {
  const raw = await readFile(filePath, 'utf8');
  const existing = JSON.parse(raw);
  const existingIds = new Set(existing.map(c => c.id));
  const toAdd = NEW_COMMANDS.filter(c => !existingIds.has(c.id));
  const merged = [...existing, ...toAdd];
  await writeFile(filePath, `${JSON.stringify(merged, null, 2)}\n`, 'utf8');
  console.log(`Added ${toAdd.length} new commands. Total: ${merged.length}.`);
  if (toAdd.length !== NEW_COMMANDS.length) {
    const skipped = NEW_COMMANDS.filter(c => existingIds.has(c.id)).map(c => c.id);
    console.log(`Skipped (already exist): ${skipped.join(', ')}`);
  }
}

main().catch(e => { console.error(e); process.exitCode = 1; });

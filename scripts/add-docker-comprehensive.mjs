import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const filePath = path.join(__dirname, '..', 'public', 'commands.json');

const NEW_COMMANDS = [

  // ─── Docker container management ────────────────────────────────────
  {
    "id": "docker_ps_quiet",
    "command": { "windows": "docker ps -q", "mac": "docker ps -q", "linux": "docker ps -q" },
    "title": "List only container IDs",
    "descriptionShort": "Show only the container IDs of running containers.",
    "descriptionLong": "`docker ps -q` (quiet mode) prints only the container IDs, one per line. Useful for scripts and piping into other commands like `docker rm` or `xargs`.",
    "searchKeywords": ["docker ps -q", "container ids", "quiet mode", "list container ids"],
    "intentKeywords": ["get just container ids", "list container ids for scripting"],
    "category": "Docker", "subcategory": "Container management",
    "variants": ["docker ps -q", "docker ps -aq (all containers, ids only)"],
    "examples": [
      { "scenario": "Get container IDs and pass them to another command", "commandLine": "docker ps -q | xargs docker stop", "expectedOutputOrEffect": "Stops all running containers using their IDs", "notes": "-q with xargs is a common pattern." }
    ],
    "flags": [{ "flag": "-q", "meaning": "Quiet — show only container IDs" }],
    "relatedCommands": ["docker_ps", "docker_stop_rm"]
  },

  {
    "id": "docker_start",
    "command": { "windows": "docker start", "mac": "docker start", "linux": "docker start" },
    "title": "Start a stopped container",
    "descriptionShort": "Restart a previously stopped container.",
    "descriptionLong": "`docker start` boots up a stopped container and re-runs its entrypoint. Different from `docker run` which creates a new container. Use `-a` to attach and see output, or leave detached (default).",
    "searchKeywords": ["docker start", "restart container", "start stopped container"],
    "intentKeywords": ["start a container that was stopped", "boot up a stopped container"],
    "category": "Docker", "subcategory": "Container management",
    "variants": ["docker start container_name", "docker start -a container_name (attach output)", "docker start -i container_name (attach stdin)"],
    "examples": [
      { "scenario": "Restart a container after it was stopped", "commandLine": "docker start myapp", "expectedOutputOrEffect": "myapp starts running in the background (detached)", "notes": "Use -a to see the output." }
    ],
    "flags": [
      { "flag": "-a", "meaning": "Attach to the container and show output" },
      { "flag": "-i", "meaning": "Attach stdin even if not running in interactive mode" }
    ],
    "relatedCommands": ["docker_stop_rm", "docker_run"]
  },

  {
    "id": "docker_stop",
    "command": { "windows": "docker stop", "mac": "docker stop", "linux": "docker stop" },
    "title": "Stop a running container",
    "descriptionShort": "Gracefully shut down a running container.",
    "descriptionLong": "`docker stop` sends SIGTERM to the main process, giving it a grace period (default 10s) to shut down cleanly. After the grace period, SIGKILL is sent if needed. Use `docker kill` for immediate forceful termination.",
    "searchKeywords": ["docker stop", "stop container", "graceful shutdown", "docker shutdown"],
    "intentKeywords": ["stop a running container", "shut down a container cleanly"],
    "category": "Docker", "subcategory": "Container management",
    "variants": ["docker stop container_name", "docker stop -t 5 container_name (5s timeout)"],
    "examples": [
      { "scenario": "Gracefully stop a web server", "commandLine": "docker stop web-server", "expectedOutputOrEffect": "web-server receives SIGTERM and shuts down; container state becomes Exited", "notes": "Use docker kill for immediate termination without grace period." }
    ],
    "flags": [
      { "flag": "-t <N>", "meaning": "Grace period in seconds before SIGKILL (default 10)" }
    ],
    "relatedCommands": ["docker_start", "docker_restart", "docker_kill"]
  },

  {
    "id": "docker_restart",
    "command": { "windows": "docker restart", "mac": "docker restart", "linux": "docker restart" },
    "title": "Restart a container",
    "descriptionShort": "Stop and immediately start a container.",
    "descriptionLong": "`docker restart` combines stop + start in one command. Useful after config changes or to recover from a stuck process. Restart sends SIGTERM, waits for graceful shutdown, then starts again.",
    "searchKeywords": ["docker restart", "restart container", "reboot container", "reload container"],
    "intentKeywords": ["restart a running container", "stop and start a container"],
    "category": "Docker", "subcategory": "Container management",
    "variants": ["docker restart container_name", "docker restart -t 5 container_name"],
    "examples": [
      { "scenario": "Restart a service after updating its config", "commandLine": "docker restart myapi", "expectedOutputOrEffect": "myapi stops gracefully, then starts again with the new config", "notes": "Restart keeps the container's configuration and data (unless it was deleted)." }
    ],
    "flags": [{ "flag": "-t <N>", "meaning": "Grace period before SIGKILL" }],
    "relatedCommands": ["docker_stop", "docker_start"]
  },

  {
    "id": "docker_rm_force",
    "command": { "windows": "docker rm -f", "mac": "docker rm -f", "linux": "docker rm -f" },
    "title": "Force remove a container",
    "descriptionShort": "Delete a container immediately, even if it's running.",
    "descriptionLong": "`docker rm -f` forcefully deletes a container without stopping it first (sends SIGKILL instead of SIGTERM). Useful for cleaning up stuck or unwanted containers. Without `-f`, docker rm only removes stopped containers.",
    "searchKeywords": ["docker rm -f", "force remove", "delete running container", "docker rm force"],
    "intentKeywords": ["delete a container immediately", "remove a running container"],
    "category": "Docker", "subcategory": "Container management",
    "variants": ["docker rm -f container_name", "docker rm container_name (stopped only)"],
    "examples": [
      { "scenario": "Remove a stuck container immediately", "commandLine": "docker rm -f stuck_app", "expectedOutputOrEffect": "stuck_app is immediately terminated and deleted", "notes": "-f is required to remove a running container; without it, you must stop it first." }
    ],
    "flags": [
      { "flag": "-f", "meaning": "Force remove even if running" },
      { "flag": "-v", "meaning": "Also remove associated volumes" }
    ],
    "relatedCommands": ["docker_stop_rm", "docker_container_prune"]
  },

  {
    "id": "docker_container_prune",
    "command": { "windows": "docker container prune", "mac": "docker container prune", "linux": "docker container prune" },
    "title": "Remove all stopped containers",
    "descriptionShort": "Clean up exited containers in bulk.",
    "descriptionLong": "`docker container prune` removes all stopped (exited) containers at once. Asks for confirmation. Useful for cleanup after testing. Does not remove running containers.",
    "searchKeywords": ["docker container prune", "remove stopped containers", "cleanup containers", "delete exited containers"],
    "intentKeywords": ["clean up stopped containers", "remove all exited containers at once"],
    "category": "Docker", "subcategory": "Container management",
    "variants": ["docker container prune", "docker container prune -f (no confirmation)"],
    "examples": [
      { "scenario": "Clean up all stopped containers", "commandLine": "docker container prune -f", "expectedOutputOrEffect": "All stopped containers are deleted; reports how much space was freed", "notes": "Does not affect running containers or their data." }
    ],
    "flags": [{ "flag": "-f", "meaning": "Skip confirmation prompt" }],
    "relatedCommands": ["docker_rm_force", "docker_prune"]
  },

  {
    "id": "docker_logs_follow",
    "command": { "windows": "docker logs -f", "mac": "docker logs -f", "linux": "docker logs -f" },
    "title": "Follow container logs in real time",
    "descriptionShort": "Stream live log output from a running container.",
    "descriptionLong": "`docker logs -f` (follow) continuously outputs new log lines as they appear, similar to `tail -f`. Ctrl+C to exit. Essential for monitoring and debugging live containers.",
    "searchKeywords": ["docker logs -f", "follow logs", "tail logs", "stream logs", "live logs"],
    "intentKeywords": ["watch container logs live", "follow a container's output in real time"],
    "category": "Docker", "subcategory": "Container management",
    "variants": ["docker logs -f container_name", "docker logs -f --tail 50 container_name (last 50 + follow)"],
    "examples": [
      { "scenario": "Watch a web server's access logs live", "commandLine": "docker logs -f web-server", "expectedOutputOrEffect": "Streams all new log output from web-server until you Ctrl+C", "notes": "Add --tail N to show the last N lines before following." }
    ],
    "flags": [{ "flag": "-f", "meaning": "Follow — continuously stream new logs" }],
    "relatedCommands": ["docker_logs_advanced"]
  },

  {
    "id": "docker_logs_tail",
    "command": { "windows": "docker logs --tail", "mac": "docker logs --tail", "linux": "docker logs --tail" },
    "title": "Show last N lines of container logs",
    "descriptionShort": "Print only the most recent log lines without following.",
    "descriptionLong": "`--tail N` shows only the last N lines of logs, avoiding huge output. Useful with `--follow` to start from recent history. Default without flags shows all logs.",
    "searchKeywords": ["docker logs --tail", "last lines", "log tail", "recent logs", "docker logs tail"],
    "intentKeywords": ["see the last few lines of container logs", "limit log output to recent entries"],
    "category": "Docker", "subcategory": "Container management",
    "variants": ["docker logs --tail 50 container_name", "docker logs --tail 0 -f container_name (follow new only)"],
    "examples": [
      { "scenario": "See the last 100 error lines from a container", "commandLine": "docker logs --tail 100 myapp 2>&1 | grep ERROR", "expectedOutputOrEffect": "Shows up to 100 lines of recent logs, then filters for ERROR", "notes": "--tail 0 -f follows only new logs without historical context." }
    ],
    "flags": [{ "flag": "--tail <N>", "meaning": "Show only the last N lines" }],
    "relatedCommands": ["docker_logs_advanced", "docker_logs_follow"]
  },

  {
    "id": "docker_top",
    "command": { "windows": "docker top", "mac": "docker top", "linux": "docker top" },
    "title": "Show running processes inside a container",
    "descriptionShort": "Display the process tree of a running container.",
    "descriptionLong": "`docker top` shows the running processes inside a container with their PIDs, CPU, memory, and command. Similar to `ps aux` inside the container but without needing to exec.",
    "searchKeywords": ["docker top", "container processes", "ps inside container", "process list"],
    "intentKeywords": ["see what processes are running in a container", "check container process tree"],
    "category": "Docker", "subcategory": "Container management",
    "variants": ["docker top container_name"],
    "examples": [
      { "scenario": "Check what processes are running inside a container", "commandLine": "docker top myapp", "expectedOutputOrEffect": "Shows UID, PID, CPU %, MEM, and command for each process", "notes": "Useful to diagnose runaway processes or confirm expected services are running." }
    ],
    "flags": [],
    "relatedCommands": ["docker_exec", "docker_inspect"]
  },

  {
    "id": "docker_diff",
    "command": { "windows": "docker diff", "mac": "docker diff", "linux": "docker diff" },
    "title": "Show file changes in a container",
    "descriptionShort": "Display which files have been added, modified, or deleted in the container.",
    "descriptionLong": "`docker diff` compares the container's filesystem to its image's filesystem. A = added, M = modified, D = deleted. Useful to see what a running container has changed on disk.",
    "searchKeywords": ["docker diff", "file changes", "filesystem changes", "container modifications"],
    "intentKeywords": ["see what files changed in a container", "find modified files in container"],
    "category": "Docker", "subcategory": "Container management",
    "variants": ["docker diff container_name"],
    "examples": [
      { "scenario": "Check what files a container has modified since startup", "commandLine": "docker diff myapp | head -20", "expectedOutputOrEffect": "Shows first 20 changes: files added (A), modified (M), or deleted (D)", "notes": "Great for debugging or auditing container behavior." }
    ],
    "flags": [],
    "relatedCommands": ["docker_inspect"]
  },

  // ─── Docker image management ────────────────────────────────────────
  {
    "id": "docker_image_ls",
    "command": { "windows": "docker image ls", "mac": "docker image ls", "linux": "docker image ls" },
    "title": "List local Docker images",
    "descriptionShort": "Show all images cached locally (equivalent to docker images).",
    "descriptionLong": "`docker image ls` and `docker images` are identical — both list all cached images with their repo, tag, ID, creation date, and size. Part of the newer `docker image` command structure (cleaner organization).",
    "searchKeywords": ["docker image ls", "list images", "image ls", "docker images"],
    "intentKeywords": ["list all docker images on my machine"],
    "category": "Docker", "subcategory": "Image management",
    "variants": ["docker image ls", "docker image ls -a (include intermediate)"],
    "examples": [
      { "scenario": "List all images with their sizes", "commandLine": "docker image ls", "expectedOutputOrEffect": "Shows REPOSITORY, TAG, IMAGE ID, CREATED, and SIZE", "notes": "Same output as docker images — just a different command structure." }
    ],
    "flags": [],
    "relatedCommands": ["docker_images"]
  },

  {
    "id": "docker_build_args",
    "command": { "windows": "docker build --build-arg", "mac": "docker build --build-arg", "linux": "docker build --build-arg" },
    "title": "Build image with arguments",
    "descriptionShort": "Pass build-time variables to the Dockerfile.",
    "descriptionLong": "`--build-arg KEY=VALUE` sets ARG variables in the Dockerfile during build. Used for dynamic builds (e.g., different versions, configuration). Must be declared in Dockerfile with `ARG KEY`.",
    "searchKeywords": ["docker build --build-arg", "build arguments", "arg docker", "dockerfile arg"],
    "intentKeywords": ["pass variables to docker build", "set build arguments"],
    "category": "Docker", "subcategory": "Image building",
    "variants": ["docker build --build-arg VERSION=1.0 -t app .", "docker build --build-arg ENV=prod -t myapp ."],
    "examples": [
      { "scenario": "Build with a dynamic version passed as an argument", "commandLine": "docker build --build-arg VERSION=2.3.1 -t myapp:2.3.1 .", "expectedOutputOrEffect": "Dockerfile's ARG VERSION=2.3.1 during build", "notes": "Dockerfile must declare: ARG VERSION" }
    ],
    "flags": [{ "flag": "--build-arg <KEY=VALUE>", "meaning": "Set a build-time argument" }],
    "relatedCommands": ["docker_build"]
  },

  {
    "id": "docker_build_no_cache",
    "command": { "windows": "docker build --no-cache", "mac": "docker build --no-cache", "linux": "docker build --no-cache" },
    "title": "Build image without using cache",
    "descriptionShort": "Force a fresh build from scratch, ignoring cached layers.",
    "descriptionLong": "By default, Docker caches each layer to speed up rebuilds. `--no-cache` rebuilds all layers from scratch. Useful after updating base images or dependencies that are rarely changed.",
    "searchKeywords": ["docker build --no-cache", "rebuild from scratch", "clear cache", "no cache build"],
    "intentKeywords": ["rebuild a docker image from scratch", "ignore cache and rebuild"],
    "category": "Docker", "subcategory": "Image building",
    "variants": ["docker build --no-cache -t myapp .", "docker build --pull --no-cache -t myapp ."],
    "examples": [
      { "scenario": "Force a clean rebuild after updating dependencies", "commandLine": "docker build --no-cache -t myapp:latest .", "expectedOutputOrEffect": "All Dockerfile layers are rebuilt without using cached versions", "notes": "Combine with --pull to also fetch the latest base image." }
    ],
    "flags": [{ "flag": "--no-cache", "meaning": "Ignore cache and rebuild all layers" }],
    "relatedCommands": ["docker_build"]
  },

  {
    "id": "docker_build_pull",
    "command": { "windows": "docker build --pull", "mac": "docker build --pull", "linux": "docker build --pull" },
    "title": "Build image, pulling latest base image",
    "descriptionShort": "Fetch the latest base image from the registry before building.",
    "descriptionLong": "`--pull` pulls the latest version of the base image (FROM line) before building. Useful for always getting security updates and latest versions without manual `docker pull` steps.",
    "searchKeywords": ["docker build --pull", "pull base image", "fetch latest base", "update base image"],
    "intentKeywords": ["build with the latest base image", "pull latest before building"],
    "category": "Docker", "subcategory": "Image building",
    "variants": ["docker build --pull -t myapp .", "docker build --pull --no-cache -t myapp ."],
    "examples": [
      { "scenario": "Ensure latest security patches in base image", "commandLine": "docker build --pull -t myapp:latest .", "expectedOutputOrEffect": "Latest ubuntu/node/etc. base image is fetched, then build proceeds", "notes": "Often combined with --no-cache for maximum freshness." }
    ],
    "flags": [{ "flag": "--pull", "meaning": "Always pull the base image before building" }],
    "relatedCommands": ["docker_build", "docker_pull_push"]
  },

  {
    "id": "docker_pull_tag",
    "command": { "windows": "docker pull", "mac": "docker pull", "linux": "docker pull" },
    "title": "Pull a specific image tag",
    "descriptionShort": "Download a specific version (tag) of an image from a registry.",
    "descriptionLong": "Without a tag, `docker pull` defaults to `latest`. Use `docker pull nginx:1.20` to pull a specific version, or `docker pull nginx:alpine` for a specific variant. Download is layer-by-layer.",
    "searchKeywords": ["docker pull tag", "pull specific version", "pull docker image", "docker pull nginx:alpine"],
    "intentKeywords": ["pull a specific version of a docker image", "download a specific image tag"],
    "category": "Docker", "subcategory": "Image management",
    "variants": ["docker pull nginx:alpine", "docker pull ubuntu:20.04", "docker pull registry.io/namespace/app:v1.0"],
    "examples": [
      { "scenario": "Pull a specific lightweight Alpine version", "commandLine": "docker pull nginx:alpine", "expectedOutputOrEffect": "Downloads the nginx:alpine image in layers", "notes": "alpine images are much smaller than default (full OS) images." }
    ],
    "flags": [],
    "relatedCommands": ["docker_pull_push", "docker_images"]
  },

  {
    "id": "docker_tag_detailed",
    "command": { "windows": "docker tag", "mac": "docker tag", "linux": "docker tag" },
    "title": "Tag an image with a new name",
    "descriptionShort": "Create an alias for an image (usually for versioning or registry push).",
    "descriptionLong": "`docker tag SOURCE:tag DEST:tag` creates an alias without copying the image layers (lightweight). Used to tag local images before pushing to a registry or to create version aliases.",
    "searchKeywords": ["docker tag", "tag image", "image alias", "version tag", "docker push tag"],
    "intentKeywords": ["tag an image for pushing", "create version alias for image", "retag docker image"],
    "category": "Docker", "subcategory": "Image management",
    "variants": [
      "docker tag myapp myapp:v1.0",
      "docker tag myapp registry/myapp:latest",
      "docker tag myapp:latest myapp:v2"
    ],
    "examples": [
      { "scenario": "Tag a local image for pushing to a registry", "commandLine": "docker tag myapp:latest registry.io/myteam/myapp:v1.0\ndocker push registry.io/myteam/myapp:v1.0", "expectedOutputOrEffect": "Image is tagged with the registry path; then pushed", "notes": "Tagging is lightweight — it's just an alias to the same layers." }
    ],
    "flags": [],
    "relatedCommands": ["docker_tag", "docker_pull_push"]
  },

  {
    "id": "docker_login",
    "command": { "windows": "docker login", "mac": "docker login", "linux": "docker login" },
    "title": "Log in to a Docker registry",
    "descriptionShort": "Authenticate with Docker Hub or a private registry.",
    "descriptionLong": "`docker login` prompts for username and password, then saves credentials to ~/.docker/config.json. Required before pushing images. Use `docker login <registry>` for private registries (e.g., ECR, GCR).",
    "searchKeywords": ["docker login", "authenticate registry", "docker hub login", "private registry login"],
    "intentKeywords": ["log in to docker hub", "authenticate with a private registry"],
    "category": "Docker", "subcategory": "Image management",
    "variants": [
      "docker login",
      "docker login docker.io",
      "docker login registry.io",
      "docker login -u user -p pass registry.io (scripted, not recommended)"
    ],
    "examples": [
      { "scenario": "Log in to Docker Hub before pushing", "commandLine": "docker login\n# Enter username and password when prompted\ndocker push myuser/myapp:latest", "expectedOutputOrEffect": "Credentials are saved; subsequent docker push/pull commands work", "notes": "Credentials are stored in ~/.docker/config.json; use 'docker logout' to remove them." }
    ],
    "flags": [
      { "flag": "-u <user>", "meaning": "Username (avoid in scripts; use interactively)" },
      { "flag": "-p <pass>", "meaning": "Password (avoid in scripts; use access tokens instead)" }
    ],
    "relatedCommands": ["docker_logout", "docker_pull_push"]
  },

  {
    "id": "docker_logout",
    "command": { "windows": "docker logout", "mac": "docker logout", "linux": "docker logout" },
    "title": "Log out from a Docker registry",
    "descriptionShort": "Remove stored credentials for a registry.",
    "descriptionLong": "`docker logout` removes authentication credentials from ~/.docker/config.json. Without arguments, logs out of the default registry (Docker Hub). Specify a registry to log out of a specific one.",
    "searchKeywords": ["docker logout", "remove credentials", "docker hub logout", "logout registry"],
    "intentKeywords": ["log out from docker hub", "remove stored registry credentials"],
    "category": "Docker", "subcategory": "Image management",
    "variants": ["docker logout", "docker logout registry.io"],
    "examples": [
      { "scenario": "Log out from Docker Hub when done", "commandLine": "docker logout", "expectedOutputOrEffect": "Credentials removed from ~/.docker/config.json", "notes": "Useful for shared machines or before sharing configuration." }
    ],
    "flags": [],
    "relatedCommands": ["docker_login"]
  },

  {
    "id": "docker_search",
    "command": { "windows": "docker search", "mac": "docker search", "linux": "docker search" },
    "title": "Search Docker Hub for images",
    "descriptionShort": "Find publicly available images on Docker Hub.",
    "descriptionLong": "`docker search <term>` queries Docker Hub's index. Results show image name, description, stars (popularity), and official status. Filter by `--filter stars=<N>` or limit results with `--limit`.",
    "searchKeywords": ["docker search", "find image", "search docker hub", "image search"],
    "intentKeywords": ["find an image on docker hub", "search for available docker images"],
    "category": "Docker", "subcategory": "Image management",
    "variants": [
      "docker search nginx",
      "docker search --filter stars=100 nginx",
      "docker search --limit 10 postgres"
    ],
    "examples": [
      { "scenario": "Find the most popular Postgres images", "commandLine": "docker search --filter stars=500 postgres", "expectedOutputOrEffect": "Lists official and highly-starred postgres images", "notes": "Star count indicates popularity and likely reliability." }
    ],
    "flags": [
      { "flag": "--filter stars=<N>", "meaning": "Show only images with at least N stars" },
      { "flag": "--limit <N>", "meaning": "Limit output to N results" }
    ],
    "relatedCommands": ["docker_pull_push"]
  },

  // ─── Docker volume management ───────────────────────────────────────
  {
    "id": "docker_volume_create",
    "command": { "windows": "docker volume create", "mac": "docker volume create", "linux": "docker volume create" },
    "title": "Create a named volume",
    "descriptionShort": "Create a Docker-managed persistent volume.",
    "descriptionLong": "`docker volume create <name>` creates a named volume that Docker manages. Volumes persist data independently of containers — useful for databases or any persistent state. Data stored in `/var/lib/docker/volumes` on the host.",
    "searchKeywords": ["docker volume create", "create volume", "persistent volume", "named volume"],
    "intentKeywords": ["create a docker volume for persisting data", "create a named volume"],
    "category": "Docker", "subcategory": "Volume management",
    "variants": ["docker volume create myvolume", "docker volume create --driver local myvolume"],
    "examples": [
      { "scenario": "Create a volume for postgres data", "commandLine": "docker volume create pgdata\ndocker run -d -v pgdata:/var/lib/postgresql/data postgres", "expectedOutputOrEffect": "Volume is created; postgres container uses it for storage", "notes": "Data persists even after container is removed." }
    ],
    "flags": [{ "flag": "--driver <driver>", "meaning": "Storage driver (default: local)" }],
    "relatedCommands": ["docker_volumes"]
  },

  {
    "id": "docker_volume_inspect",
    "command": { "windows": "docker volume inspect", "mac": "docker volume inspect", "linux": "docker volume inspect" },
    "title": "Inspect a volume",
    "descriptionShort": "Show detailed information about a volume.",
    "descriptionLong": "`docker volume inspect <name>` returns JSON with volume details: driver, mount point, labels, etc. The 'Mountpoint' field shows where data is stored on the host.",
    "searchKeywords": ["docker volume inspect", "volume details", "volume info", "volume mount point"],
    "intentKeywords": ["see details about a docker volume", "find where a volume is mounted"],
    "category": "Docker", "subcategory": "Volume management",
    "variants": ["docker volume inspect myvolume"],
    "examples": [
      { "scenario": "Find where a volume's data is stored", "commandLine": "docker volume inspect pgdata | grep Mountpoint", "expectedOutputOrEffect": "Shows the host path like /var/lib/docker/volumes/pgdata/_data", "notes": "Root access needed to view files at the mountpoint directly." }
    ],
    "flags": [],
    "relatedCommands": ["docker_volumes"]
  },

  {
    "id": "docker_volume_rm",
    "command": { "windows": "docker volume rm", "mac": "docker volume rm", "linux": "docker volume rm" },
    "title": "Remove a volume",
    "descriptionShort": "Delete a volume (irreversible).",
    "descriptionLong": "`docker volume rm <name>` deletes a volume and its data. Volume must not be in use by any container. Data is permanently lost — use with caution.",
    "searchKeywords": ["docker volume rm", "remove volume", "delete volume", "docker volume delete"],
    "intentKeywords": ["delete a docker volume", "remove a volume and its data"],
    "category": "Docker", "subcategory": "Volume management",
    "variants": ["docker volume rm myvolume", "docker volume rm myvolume1 myvolume2"],
    "examples": [
      { "scenario": "Remove a test volume", "commandLine": "docker volume rm test-volume", "expectedOutputOrEffect": "Volume is deleted; data is permanently lost", "notes": "Ensure no containers are using the volume first." }
    ],
    "flags": [{ "flag": "-f", "meaning": "Force removal even if containers are using it" }],
    "relatedCommands": ["docker_volumes"]
  },

  {
    "id": "docker_volume_prune",
    "command": { "windows": "docker volume prune", "mac": "docker volume prune", "linux": "docker volume prune" },
    "title": "Remove unused volumes",
    "descriptionShort": "Delete all volumes not in use by any container.",
    "descriptionLong": "`docker volume prune` removes dangling volumes (not attached to any container). Asks for confirmation. Useful for cleanup after removing containers.",
    "searchKeywords": ["docker volume prune", "cleanup volumes", "remove unused volumes", "dangling volumes"],
    "intentKeywords": ["clean up unused docker volumes", "delete dangling volumes"],
    "category": "Docker", "subcategory": "Volume management",
    "variants": ["docker volume prune", "docker volume prune -f (no confirmation)"],
    "examples": [
      { "scenario": "Clean up orphaned volumes after removing containers", "commandLine": "docker volume prune -f", "expectedOutputOrEffect": "All unused volumes are deleted; reports space freed", "notes": "Confirms before deletion with confirmation prompt (or -f to skip)." }
    ],
    "flags": [{ "flag": "-f", "meaning": "Force pruning without confirmation" }],
    "relatedCommands": ["docker_volumes", "docker_prune"]
  },

  {
    "id": "docker_local_registry",
    "command": { "windows": "docker run registry:2", "mac": "docker run registry:2", "linux": "docker run registry:2" },
    "title": "Run a local Docker registry",
    "descriptionShort": "Set up a private Docker registry for storing images locally.",
    "descriptionLong": "The official `registry:2` image creates a Docker registry server. Tag images as `localhost:5000/name` and push them to keep them private and offline-accessible. Useful for dev environments and air-gapped networks.",
    "searchKeywords": ["docker registry", "local registry", "private registry", "docker run registry:2"],
    "intentKeywords": ["set up a local docker registry", "create a private image registry"],
    "category": "Docker", "subcategory": "Image management",
    "variants": [
      "docker run -d -p 5000:5000 --name registry registry:2",
      "docker run -d -p 5000:5000 -v registry-data:/var/lib/registry registry:2 (persistent)"
    ],
    "examples": [
      { "scenario": "Start a local registry and push an image to it", "commandLine": "docker run -d -p 5000:5000 --name registry registry:2\ndocker tag myapp:latest localhost:5000/myapp:latest\ndocker push localhost:5000/myapp:latest", "expectedOutputOrEffect": "Registry runs on port 5000; image is pushed to local storage", "notes": "Other machines can access it at <your-ip>:5000 if firewall allows." }
    ],
    "flags": [],
    "relatedCommands": ["docker_pull_push", "docker_login"]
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

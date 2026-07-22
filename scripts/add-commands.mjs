import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const filePath = path.join(__dirname, '..', 'public', 'commands.json');

const NEW_COMMANDS = [

  // ─── Docker Compose ─────────────────────────────────────────────────
  {
    "id": "docker_compose_down",
    "command": { "windows": "docker-compose down", "mac": "docker-compose down", "linux": "docker-compose down" },
    "title": "Stop and remove Compose stack",
    "descriptionShort": "Stop all services and remove their containers, networks, and volumes.",
    "descriptionLong": "`docker-compose down` stops every running service from the compose file, removes the containers and the default network it created. Add -v to also delete named volumes (careful: data will be lost).",
    "searchKeywords": ["docker-compose down", "stop all containers", "remove compose stack", "docker compose teardown"],
    "intentKeywords": ["stop my whole app stack", "tear down docker compose"],
    "category": "Docker", "subcategory": "Docker Compose",
    "variants": ["docker-compose down", "docker-compose down -v (also remove volumes)"],
    "examples": [
      { "scenario": "Stop and clean up a local dev stack completely", "commandLine": "docker-compose down -v", "expectedOutputOrEffect": "All services stopped, containers removed, named volumes deleted", "notes": "-v permanently deletes volumes — data is gone." }
    ],
    "flags": [{ "flag": "-v", "meaning": "Remove named volumes declared in the compose file" }],
    "relatedCommands": ["docker-compose up", "docker-compose logs"]
  },

  {
    "id": "docker_compose_logs",
    "command": { "windows": "docker-compose logs", "mac": "docker-compose logs", "linux": "docker-compose logs" },
    "title": "View logs for Compose services",
    "descriptionShort": "Tail or follow the combined logs of all (or a specific) service.",
    "descriptionLong": "Aggregates stdout/stderr from all containers in the compose stack, optionally filtered to one service. -f follows live; --tail limits how many historic lines are shown first.",
    "searchKeywords": ["docker-compose logs", "compose service logs", "follow compose logs", "view all container logs"],
    "intentKeywords": ["see logs for my whole stack", "follow logs of a compose service"],
    "category": "Docker", "subcategory": "Docker Compose",
    "variants": ["docker-compose logs", "docker-compose logs -f <service>", "docker-compose logs --tail=100"],
    "examples": [
      { "scenario": "Follow the live logs of just the api service", "commandLine": "docker-compose logs -f api", "expectedOutputOrEffect": "Streams new log output from the api container only", "notes": "Omit the service name to see all services interleaved." }
    ],
    "flags": [
      { "flag": "-f", "meaning": "Follow logs live" },
      { "flag": "--tail <N>", "meaning": "Show last N lines before following" }
    ],
    "relatedCommands": ["docker-compose up", "docker logs"]
  },

  {
    "id": "docker_compose_build",
    "command": { "windows": "docker-compose build", "mac": "docker-compose build", "linux": "docker-compose build" },
    "title": "Build or rebuild Compose service images",
    "descriptionShort": "Build the images for services that have a build context in the compose file.",
    "descriptionLong": "Runs `docker build` for every service whose compose definition includes a `build:` key. Use --no-cache to force a completely fresh build, ignoring Docker's layer cache.",
    "searchKeywords": ["docker-compose build", "rebuild compose image", "build service image", "no cache build"],
    "intentKeywords": ["rebuild a compose service image", "force rebuild without cache"],
    "category": "Docker", "subcategory": "Docker Compose",
    "variants": ["docker-compose build", "docker-compose build --no-cache", "docker-compose build <service>"],
    "examples": [
      { "scenario": "Rebuild a single service after a code change", "commandLine": "docker-compose build --no-cache api", "expectedOutputOrEffect": "Rebuilds the api service image from scratch, ignoring cached layers", "notes": "After building, docker-compose up to start the updated image." }
    ],
    "flags": [{ "flag": "--no-cache", "meaning": "Do not use cache when building the image" }],
    "relatedCommands": ["docker-compose up", "docker build"]
  },

  {
    "id": "docker_compose_exec",
    "command": { "windows": "docker-compose exec", "mac": "docker-compose exec", "linux": "docker-compose exec" },
    "title": "Run a command in a running Compose service",
    "descriptionShort": "Open a shell or run a one-off command inside a service's container.",
    "descriptionLong": "Identical to `docker exec` but uses the service name from docker-compose.yml instead of the container ID/name. The service must already be running (use `docker-compose up -d` first).",
    "searchKeywords": ["docker-compose exec", "shell into compose service", "exec into compose", "run command in compose"],
    "intentKeywords": ["get a shell inside a compose service", "run a command in a running compose container"],
    "category": "Docker", "subcategory": "Docker Compose",
    "variants": ["docker-compose exec <service> bash", "docker-compose exec <service> sh"],
    "examples": [
      { "scenario": "Open a psql shell inside a running postgres service", "commandLine": "docker-compose exec db psql -U postgres", "expectedOutputOrEffect": "Opens an interactive psql prompt inside the db container", "notes": "The service must be running (Up) for exec to work." }
    ],
    "flags": [],
    "relatedCommands": ["docker exec", "docker-compose up"]
  },

  {
    "id": "docker_compose_ps",
    "command": { "windows": "docker-compose ps", "mac": "docker-compose ps", "linux": "docker-compose ps" },
    "title": "List Compose service status",
    "descriptionShort": "Show which services are running, stopped, or errored in the current stack.",
    "descriptionLong": "Scoped version of `docker ps` that only shows containers belonging to the current compose project (based on docker-compose.yml in the current directory). Shows port bindings and status per service.",
    "searchKeywords": ["docker-compose ps", "compose service status", "list compose containers"],
    "intentKeywords": ["check which compose services are running"],
    "category": "Docker", "subcategory": "Docker Compose",
    "variants": ["docker-compose ps"],
    "examples": [
      { "scenario": "Check the status of a local dev stack at a glance", "commandLine": "docker-compose ps", "expectedOutputOrEffect": "Lists each service with its container name, ports, and Up/Exit status", "notes": "Much cleaner than docker ps -a when working with a compose project." }
    ],
    "flags": [],
    "relatedCommands": ["docker-compose up", "docker ps"]
  },

  {
    "id": "docker_compose_restart",
    "command": { "windows": "docker-compose restart", "mac": "docker-compose restart", "linux": "docker-compose restart" },
    "title": "Restart Compose services",
    "descriptionShort": "Stop and start one or all services without recreating containers.",
    "descriptionLong": "Sends a stop then start to the named service (or all services if none specified). Unlike `docker-compose up --force-recreate`, it does not recreate the container — it reuses the same one.",
    "searchKeywords": ["docker-compose restart", "restart compose service", "reload service"],
    "intentKeywords": ["restart a single compose service"],
    "category": "Docker", "subcategory": "Docker Compose",
    "variants": ["docker-compose restart", "docker-compose restart <service>"],
    "examples": [
      { "scenario": "Restart just the api service after a config change", "commandLine": "docker-compose restart api", "expectedOutputOrEffect": "The api container stops and starts again in place", "notes": "Use docker-compose up --force-recreate to actually rebuild and recreate." }
    ],
    "flags": [],
    "relatedCommands": ["docker-compose up", "docker-compose stop"]
  },

  // ─── Docker core additions ──────────────────────────────────────────
  {
    "id": "docker_inspect",
    "command": { "windows": "docker inspect", "mac": "docker inspect", "linux": "docker inspect" },
    "title": "Inspect container or image metadata",
    "descriptionShort": "Get the full JSON config of a running container, image, volume, or network.",
    "descriptionLong": "Returns all low-level metadata Docker stores about an object — IP address, mount points, environment variables, restart policy, etc. Pipe through `jq` to extract specific fields.",
    "searchKeywords": ["docker inspect", "container metadata", "get container ip", "inspect image", "docker json config"],
    "intentKeywords": ["see all details about a container", "find a container's IP address"],
    "category": "Docker", "subcategory": "Docker commands",
    "variants": ["docker inspect <container>", "docker inspect --format '{{.NetworkSettings.IPAddress}}' <container>"],
    "examples": [
      { "scenario": "Get only the IP address of a running container", "commandLine": "docker inspect --format '{{.NetworkSettings.IPAddress}}' my_container", "expectedOutputOrEffect": "172.17.0.3", "notes": "--format uses Go templates to pull just the field you need." }
    ],
    "flags": [{ "flag": "--format", "meaning": "Go template to extract a specific field from the JSON output" }],
    "relatedCommands": ["docker ps", "docker network"]
  },

  {
    "id": "docker_volumes",
    "command": { "windows": "docker volume", "mac": "docker volume", "linux": "docker volume" },
    "title": "Manage Docker volumes",
    "descriptionShort": "Create, list, inspect, and remove persistent data volumes.",
    "descriptionLong": "Volumes are Docker's recommended way to persist data independently of container lifecycle. `docker volume ls` lists all volumes, `docker volume rm` deletes one, and `docker volume prune` removes all unused volumes.",
    "searchKeywords": ["docker volume", "list volumes", "create volume", "remove volume", "persistent storage"],
    "intentKeywords": ["list docker volumes", "delete a volume", "create a named volume"],
    "category": "Docker", "subcategory": "Docker commands",
    "variants": ["docker volume ls", "docker volume create <name>", "docker volume rm <name>", "docker volume prune"],
    "examples": [
      { "scenario": "List all volumes to find one to clean up", "commandLine": "docker volume ls", "expectedOutputOrEffect": "Lists all named volumes with their driver type", "notes": "Check DRIVER — 'local' is the default on-disk driver." },
      { "scenario": "Remove all volumes not used by any container", "commandLine": "docker volume prune", "expectedOutputOrEffect": "Asks for confirmation then removes all dangling volumes, reclaiming disk space", "notes": "Confirm you have no important data in these volumes first." }
    ],
    "flags": [],
    "relatedCommands": ["docker run", "docker-compose"]
  },

  {
    "id": "docker_images",
    "command": { "windows": "docker images", "mac": "docker images", "linux": "docker images" },
    "title": "List local Docker images",
    "descriptionShort": "Show all images cached on this machine.",
    "descriptionLong": "Lists every image in the local Docker image cache with its repository, tag, ID, creation date, and size. `docker rmi` removes an image; `docker image prune` cleans up dangling (untagged) images.",
    "searchKeywords": ["docker images", "list images", "local images", "docker image cache", "rmi"],
    "intentKeywords": ["see all my docker images", "check image sizes", "remove an old image"],
    "category": "Docker", "subcategory": "Docker commands",
    "variants": ["docker images", "docker images -a", "docker rmi <image>", "docker image prune"],
    "examples": [
      { "scenario": "List all images sorted by size", "commandLine": "docker images --format 'table {{.Repository}}\\t{{.Tag}}\\t{{.Size}}'", "expectedOutputOrEffect": "Formatted table showing repo, tag, and size for each image", "notes": "Use docker rmi <id> to remove images you no longer need." }
    ],
    "flags": [
      { "flag": "-a", "meaning": "Show all images including intermediate layers" },
      { "flag": "--format", "meaning": "Custom output format using Go templates" }
    ],
    "relatedCommands": ["docker build", "docker pull", "docker rmi"]
  },

  {
    "id": "docker_pull_push",
    "command": { "windows": "docker pull / push", "mac": "docker pull / push", "linux": "docker pull / push" },
    "title": "Pull or push a Docker image",
    "descriptionShort": "Download an image from a registry, or upload a local image to one.",
    "descriptionLong": "`docker pull` downloads an image (or a specific tag) from Docker Hub or a private registry. `docker push` uploads a locally built and tagged image to a registry so others or deployments can use it.",
    "searchKeywords": ["docker pull", "docker push", "download image", "push to registry", "docker hub"],
    "intentKeywords": ["download a docker image", "push my image to docker hub"],
    "category": "Docker", "subcategory": "Docker commands",
    "variants": ["docker pull <image>:<tag>", "docker push <repo>/<image>:<tag>"],
    "examples": [
      { "scenario": "Pull a specific version of postgres", "commandLine": "docker pull postgres:16", "expectedOutputOrEffect": "Downloads the postgres:16 image and all its layers to local cache", "notes": "Omit the tag to pull 'latest'." },
      { "scenario": "Push a locally built image to Docker Hub", "commandLine": "docker push myuser/myapp:1.0.0", "expectedOutputOrEffect": "Uploads the image layers to Docker Hub under myuser/myapp", "notes": "Run docker login first if you're not already authenticated." }
    ],
    "flags": [],
    "relatedCommands": ["docker build", "docker images", "docker tag"]
  },

  {
    "id": "docker_cp",
    "command": { "windows": "docker cp", "mac": "docker cp", "linux": "docker cp" },
    "title": "Copy files between host and container",
    "descriptionShort": "Copy files or directories from the host into a container, or the reverse.",
    "descriptionLong": "Works like cp but crosses the Docker boundary. The container does not have to be running — files can be copied into or out of stopped containers too. Use container_name:/path syntax to address a path inside the container.",
    "searchKeywords": ["docker cp", "copy file to container", "copy from container", "extract file from container"],
    "intentKeywords": ["copy a config into a container", "extract a log file from a container"],
    "category": "Docker", "subcategory": "Docker commands",
    "variants": ["docker cp <src> <container>:<dest>", "docker cp <container>:<src> <dest>"],
    "examples": [
      { "scenario": "Extract a log file from a stopped container for inspection", "commandLine": "docker cp my_container:/var/log/app.log ./app.log", "expectedOutputOrEffect": "app.log appears in the current directory on your host", "notes": "Useful when a container has crashed and you can't exec into it." }
    ],
    "flags": [],
    "relatedCommands": ["docker exec", "docker run"]
  },

  {
    "id": "docker_stats",
    "command": { "windows": "docker stats", "mac": "docker stats", "linux": "docker stats" },
    "title": "Live resource usage of containers",
    "descriptionShort": "Watch real-time CPU, memory, and network usage for all running containers.",
    "descriptionLong": "Streams a live dashboard of resource consumption (CPU %, memory used/limit, network I/O, block I/O) for every running container. Press Ctrl+C to exit. Pass a container name to narrow to one.",
    "searchKeywords": ["docker stats", "container cpu usage", "container memory usage", "live container stats"],
    "intentKeywords": ["see which container is using the most memory", "monitor container resources live"],
    "category": "Docker", "subcategory": "Docker commands",
    "variants": ["docker stats", "docker stats <container>", "docker stats --no-stream (snapshot only)"],
    "examples": [
      { "scenario": "Get a one-time snapshot of resource usage for all containers", "commandLine": "docker stats --no-stream", "expectedOutputOrEffect": "Prints current CPU/memory for each container and exits immediately", "notes": "Drop --no-stream for a live-updating view." }
    ],
    "flags": [{ "flag": "--no-stream", "meaning": "Print one snapshot then exit instead of streaming" }],
    "relatedCommands": ["docker ps", "docker logs"]
  },

  {
    "id": "docker_prune",
    "command": { "windows": "docker system prune", "mac": "docker system prune", "linux": "docker system prune" },
    "title": "Remove all unused Docker resources",
    "descriptionShort": "Free disk space by deleting stopped containers, dangling images, and unused networks.",
    "descriptionLong": "`docker system prune` removes stopped containers, all dangling images, and unused networks in one shot. Add -a to also remove all images not currently used by a running container. Add --volumes to include unused volumes.",
    "searchKeywords": ["docker prune", "docker cleanup", "free docker disk space", "remove dangling images", "docker system prune"],
    "intentKeywords": ["clean up docker disk space", "remove all unused docker resources"],
    "category": "Docker", "subcategory": "Docker commands",
    "variants": ["docker system prune", "docker system prune -a", "docker system prune -a --volumes"],
    "examples": [
      { "scenario": "Aggressive cleanup on a disk-full dev machine", "commandLine": "docker system prune -a --volumes", "expectedOutputOrEffect": "Removes all stopped containers, all unused images, all unused volumes, and unused networks", "notes": "This will force you to re-pull images next time you need them." }
    ],
    "flags": [
      { "flag": "-a", "meaning": "Also remove images not referenced by any container" },
      { "flag": "--volumes", "meaning": "Also remove unused volumes" }
    ],
    "relatedCommands": ["docker images", "docker volume"]
  },

  {
    "id": "docker_restart",
    "command": { "windows": "docker restart", "mac": "docker restart", "linux": "docker restart" },
    "title": "Restart a container",
    "descriptionShort": "Stop and then immediately start a container again.",
    "descriptionLong": "Sends SIGTERM to the container process, waits a grace period, then starts it again. Useful after changing environment variables or config files that were bind-mounted into the container.",
    "searchKeywords": ["docker restart", "restart container", "reload container"],
    "intentKeywords": ["restart a running container without removing it"],
    "category": "Docker", "subcategory": "Docker commands",
    "variants": ["docker restart <container>", "docker restart -t <seconds> <container>"],
    "examples": [
      { "scenario": "Restart a web container after updating its .env file", "commandLine": "docker restart my_app", "expectedOutputOrEffect": "Container stops and starts again, picking up any config changes", "notes": "Bind-mounted files are re-read on start; environment variables set via -e are not changed without docker run." }
    ],
    "flags": [{ "flag": "-t <N>", "meaning": "Seconds to wait before killing the container if stop doesn't complete" }],
    "relatedCommands": ["docker stop", "docker start"]
  },

  {
    "id": "docker_logs_advanced",
    "command": { "windows": "docker logs", "mac": "docker logs", "linux": "docker logs" },
    "title": "Filter container logs by time or keyword",
    "descriptionShort": "Show logs from a specific time window or pipe them into grep.",
    "descriptionLong": "docker logs supports --since and --until to narrow output to a time range (relative like '1h' or absolute ISO timestamps), and --tail to show only the last N lines. Pipe into grep to search for specific patterns.",
    "searchKeywords": ["docker logs since", "docker logs grep", "filter container logs", "docker logs time range", "search docker logs"],
    "intentKeywords": ["find errors in docker logs from the last hour", "search a container log for a keyword"],
    "category": "Docker", "subcategory": "Docker commands",
    "variants": ["docker logs --since 1h <container>", "docker logs --since 2026-07-21T09:00:00 <container>", "docker logs <container> 2>&1 | grep ERROR"],
    "examples": [
      { "scenario": "Find all ERROR lines in a container's logs from the last 30 minutes", "commandLine": "docker logs --since 30m my_container 2>&1 | grep -i error", "expectedOutputOrEffect": "Prints only lines containing 'error' from the last 30 minutes of container output", "notes": "2>&1 is needed because docker logs writes to both stdout and stderr." }
    ],
    "flags": [
      { "flag": "--since <duration>", "meaning": "Show logs from the last N minutes/hours (e.g. 30m, 2h) or since an ISO timestamp" },
      { "flag": "--until <duration>", "meaning": "Show logs before this time" },
      { "flag": "--tail <N>", "meaning": "Show only the last N lines" }
    ],
    "relatedCommands": ["docker logs", "grep", "journalctl"]
  },

  // ─── Kubernetes additions ────────────────────────────────────────────
  {
    "id": "kubectl_delete",
    "command": { "windows": "kubectl delete", "mac": "kubectl delete", "linux": "kubectl delete" },
    "title": "Delete Kubernetes resources",
    "descriptionShort": "Remove pods, deployments, services, or other resources from the cluster.",
    "descriptionLong": "Deletes one or more Kubernetes resources either by name, by label selector, or by the same manifest file used to create them. Deleting a Deployment also removes its ReplicaSet and Pods.",
    "searchKeywords": ["kubectl delete", "delete pod", "delete deployment", "remove kubernetes resource"],
    "intentKeywords": ["delete a pod", "remove a deployment from kubernetes"],
    "category": "Kubernetes", "subcategory": "Kubectl",
    "variants": ["kubectl delete pod <name>", "kubectl delete -f <file.yaml>", "kubectl delete deployment <name>", "kubectl delete all --all -n <ns>"],
    "examples": [
      { "scenario": "Delete all resources created by a manifest file", "commandLine": "kubectl delete -f app-deployment.yaml", "expectedOutputOrEffect": "Removes all resources described in the file from the cluster", "notes": "This is the clean inverse of kubectl apply -f." }
    ],
    "flags": [{ "flag": "-f <file>", "meaning": "Delete all resources described in this manifest file" }],
    "relatedCommands": ["kubectl apply", "kubectl get"]
  },

  {
    "id": "kubectl_exec",
    "command": { "windows": "kubectl exec", "mac": "kubectl exec", "linux": "kubectl exec" },
    "title": "Run a command inside a pod",
    "descriptionShort": "Open a shell or execute a one-off command inside a running pod.",
    "descriptionLong": "Runs a command directly inside a pod's container. `-it` gives an interactive terminal — same as `docker exec -it`. Use -- to separate kubectl flags from the command you want to run.",
    "searchKeywords": ["kubectl exec", "shell into pod", "exec into pod", "run command in kubernetes pod"],
    "intentKeywords": ["get a shell inside a kubernetes pod", "run a debug command in a pod"],
    "category": "Kubernetes", "subcategory": "Kubectl",
    "variants": ["kubectl exec -it <pod> -- bash", "kubectl exec -it <pod> -c <container> -- sh"],
    "examples": [
      { "scenario": "Get an interactive shell inside a running pod", "commandLine": "kubectl exec -it my-pod -- bash", "expectedOutputOrEffect": "Opens a bash shell inside the pod", "notes": "Use sh instead of bash on minimal images. Add -c <container> if the pod has multiple containers." }
    ],
    "flags": [
      { "flag": "-it", "meaning": "Interactive terminal" },
      { "flag": "-c <container>", "meaning": "Target a specific container in a multi-container pod" }
    ],
    "relatedCommands": ["kubectl get", "kubectl describe", "docker exec"]
  },

  {
    "id": "kubectl_port_forward",
    "command": { "windows": "kubectl port-forward", "mac": "kubectl port-forward", "linux": "kubectl port-forward" },
    "title": "Forward a local port to a pod or service",
    "descriptionShort": "Access a Kubernetes pod or service on your local machine without exposing it publicly.",
    "descriptionLong": "Creates a tunnel from a port on your machine to a port inside a pod or service in the cluster. Useful for accessing dashboards, databases, or services that are only reachable inside the cluster.",
    "searchKeywords": ["kubectl port-forward", "port forwarding kubernetes", "access pod locally", "forward kubernetes port", "local port to pod"],
    "intentKeywords": ["access a kubernetes service locally", "forward a port from a pod to my machine"],
    "category": "Kubernetes", "subcategory": "Kubectl",
    "variants": ["kubectl port-forward pod/<name> 8080:80", "kubectl port-forward svc/<name> 5432:5432", "kubectl port-forward deploy/<name> 3000:3000"],
    "examples": [
      { "scenario": "Access a Postgres database inside the cluster from a local client", "commandLine": "kubectl port-forward svc/postgres 5432:5432", "expectedOutputOrEffect": "You can now connect to postgres on localhost:5432 as if it were running locally", "notes": "This blocks the terminal; run in background with & or a separate tab." }
    ],
    "flags": [],
    "relatedCommands": ["kubectl get", "kubectl expose"]
  },

  {
    "id": "kubectl_config",
    "command": { "windows": "kubectl config", "mac": "kubectl config", "linux": "kubectl config" },
    "title": "Manage kubeconfig contexts",
    "descriptionShort": "Switch between clusters, users, and namespaces configured in your kubeconfig.",
    "descriptionLong": "kubectl uses a kubeconfig file (~/.kube/config) to store cluster connection info and credentials. `kubectl config get-contexts` lists available contexts, `use-context` switches the active one, and `set-context --current --namespace` changes the default namespace.",
    "searchKeywords": ["kubectl config", "switch cluster", "change context", "kubeconfig", "kubectl use-context", "switch namespace"],
    "intentKeywords": ["switch to a different kubernetes cluster", "change the default namespace"],
    "category": "Kubernetes", "subcategory": "Kubectl",
    "variants": ["kubectl config get-contexts", "kubectl config use-context <name>", "kubectl config set-context --current --namespace=<ns>"],
    "examples": [
      { "scenario": "Switch to a different cluster context", "commandLine": "kubectl config use-context prod-cluster", "expectedOutputOrEffect": "All subsequent kubectl commands now target prod-cluster", "notes": "Run get-contexts first to see available context names." },
      { "scenario": "Set a default namespace so you stop typing -n on every command", "commandLine": "kubectl config set-context --current --namespace=data-eng", "expectedOutputOrEffect": "kubectl commands now default to the data-eng namespace", "notes": "Useful when working in one namespace for an extended session." }
    ],
    "flags": [],
    "relatedCommands": ["kubectl get", "kubectl apply"]
  },

  {
    "id": "kubectl_scale",
    "command": { "windows": "kubectl scale", "mac": "kubectl scale", "linux": "kubectl scale" },
    "title": "Scale a deployment",
    "descriptionShort": "Set the number of replicas for a deployment, statefulset, or replicaset.",
    "descriptionLong": "Adjusts how many pod replicas Kubernetes maintains for a workload. Scaling to 0 stops all pods without deleting the deployment. Scaling up creates new pods to match the desired count.",
    "searchKeywords": ["kubectl scale", "scale deployment", "change replicas", "scale down", "scale up kubernetes"],
    "intentKeywords": ["scale a kubernetes deployment", "set replica count", "stop all pods temporarily"],
    "category": "Kubernetes", "subcategory": "Kubectl",
    "variants": ["kubectl scale deployment <name> --replicas=<N>", "kubectl scale deployment <name> --replicas=0"],
    "examples": [
      { "scenario": "Scale a deployment to zero to temporarily take it offline", "commandLine": "kubectl scale deployment my-api --replicas=0", "expectedOutputOrEffect": "All pods for my-api are terminated; deployment definition remains intact", "notes": "Scale back up with --replicas=3 (or whatever your normal count is) to restore it." }
    ],
    "flags": [{ "flag": "--replicas=<N>", "meaning": "Desired number of pod replicas" }],
    "relatedCommands": ["kubectl get", "kubectl rollout"]
  },

  {
    "id": "kubectl_rollout",
    "command": { "windows": "kubectl rollout", "mac": "kubectl rollout", "linux": "kubectl rollout" },
    "title": "Manage and undo deployment rollouts",
    "descriptionShort": "Check rollout status, view history, or roll back to a previous version.",
    "descriptionLong": "`kubectl rollout status` waits until a rollout completes. `kubectl rollout history` shows past revisions. `kubectl rollout undo` rolls the deployment back to the previous (or a specific) revision.",
    "searchKeywords": ["kubectl rollout", "rollback kubernetes", "undo deployment", "rollout history", "rollout status"],
    "intentKeywords": ["roll back a failed deployment", "undo a kubernetes rollout", "check if rollout is done"],
    "category": "Kubernetes", "subcategory": "Kubectl",
    "variants": ["kubectl rollout status deploy/<name>", "kubectl rollout history deploy/<name>", "kubectl rollout undo deploy/<name>"],
    "examples": [
      { "scenario": "Roll back a deployment after a bad release", "commandLine": "kubectl rollout undo deployment my-api", "expectedOutputOrEffect": "Kubernetes reverts the deployment to the previous revision's pod template", "notes": "Use --to-revision=<N> to roll back to a specific historic revision." }
    ],
    "flags": [{ "flag": "--to-revision=<N>", "meaning": "Roll back to a specific revision number from rollout history" }],
    "relatedCommands": ["kubectl apply", "kubectl scale", "kubectl describe"]
  },

  {
    "id": "kubectl_top",
    "command": { "windows": "kubectl top", "mac": "kubectl top", "linux": "kubectl top" },
    "title": "Show CPU and memory usage in the cluster",
    "descriptionShort": "Display live resource consumption for pods or nodes.",
    "descriptionLong": "`kubectl top pods` shows CPU/memory used by each pod, and `kubectl top nodes` shows node-level utilization. Requires the metrics-server to be running in the cluster.",
    "searchKeywords": ["kubectl top", "pod resource usage", "node resource usage", "kubernetes cpu memory", "metrics server"],
    "intentKeywords": ["see which pod is using the most cpu", "check kubernetes resource usage"],
    "category": "Kubernetes", "subcategory": "Kubectl",
    "variants": ["kubectl top pods", "kubectl top pods -n <ns>", "kubectl top nodes"],
    "examples": [
      { "scenario": "Find the most resource-hungry pods in the data-eng namespace", "commandLine": "kubectl top pods -n data-eng --sort-by=memory", "expectedOutputOrEffect": "Lists pods sorted by memory consumption, highest first", "notes": "metrics-server must be installed; many managed clusters include it by default." }
    ],
    "flags": [{ "flag": "--sort-by", "meaning": "Sort output by cpu or memory" }],
    "relatedCommands": ["kubectl get", "kubectl describe"]
  },

  {
    "id": "kubectl_cp",
    "command": { "windows": "kubectl cp", "mac": "kubectl cp", "linux": "kubectl cp" },
    "title": "Copy files between local machine and a pod",
    "descriptionShort": "Transfer files to or from a running pod without exec or SSH.",
    "descriptionLong": "Works like `scp` but targets a Kubernetes pod. Use `<namespace>/<pod>:/path` or just `<pod>:/path` to specify the pod-side path.",
    "searchKeywords": ["kubectl cp", "copy file to pod", "copy from pod", "upload to kubernetes", "download from kubernetes"],
    "intentKeywords": ["copy a file into a running pod", "extract a file from a pod"],
    "category": "Kubernetes", "subcategory": "Kubectl",
    "variants": ["kubectl cp <local> <pod>:<dest>", "kubectl cp <pod>:<src> <local>"],
    "examples": [
      { "scenario": "Copy a config file into a running pod", "commandLine": "kubectl cp ./config.yaml my-pod:/app/config.yaml", "expectedOutputOrEffect": "config.yaml appears at /app/config.yaml inside the pod", "notes": "tar must be available inside the container; it's used internally by kubectl cp." }
    ],
    "flags": [],
    "relatedCommands": ["kubectl exec", "docker cp"]
  },

  {
    "id": "kubectl_create_namespace",
    "command": { "windows": "kubectl create namespace", "mac": "kubectl create namespace", "linux": "kubectl create namespace" },
    "title": "Create a Kubernetes namespace",
    "descriptionShort": "Add a new namespace to isolate workloads within the cluster.",
    "descriptionLong": "Namespaces partition a single cluster into virtual clusters, letting teams share the same cluster while keeping their resources separate. Use `kubectl get namespaces` to list existing ones.",
    "searchKeywords": ["kubectl namespace", "create namespace", "kubernetes namespace", "list namespaces"],
    "intentKeywords": ["create a new kubernetes namespace", "list all namespaces"],
    "category": "Kubernetes", "subcategory": "Kubectl",
    "variants": ["kubectl create namespace <name>", "kubectl get namespaces", "kubectl delete namespace <name>"],
    "examples": [
      { "scenario": "Create a namespace for a staging environment", "commandLine": "kubectl create namespace staging", "expectedOutputOrEffect": "A new namespace 'staging' is created in the cluster", "notes": "Then use -n staging (or set it as default in kubeconfig) on all subsequent commands." }
    ],
    "flags": [],
    "relatedCommands": ["kubectl config", "kubectl apply"]
  },

  // ─── Files & Directories additions ──────────────────────────────────
  {
    "id": "sed",
    "command": { "windows": "N/A (use PowerShell -replace)", "mac": "sed", "linux": "sed" },
    "title": "Stream edit — find and replace in files",
    "descriptionShort": "Replace text patterns in files or piped input without opening an editor.",
    "descriptionLong": "`sed` (stream editor) processes text line by line. The most common use is `sed 's/old/new/g'` to replace all occurrences of a string. Use -i to edit a file in-place instead of just printing the result. macOS requires `sed -i ''`.",
    "searchKeywords": ["sed", "find replace", "stream edit", "replace text in file", "sed substitute"],
    "intentKeywords": ["replace a string in a file", "find and replace without opening an editor"],
    "category": "Files & Directories", "subcategory": "Text editing and processing",
    "variants": ["sed 's/old/new/g' <file>", "sed -i 's/old/new/g' <file> (in-place)"],
    "examples": [
      { "scenario": "Replace localhost with a production hostname in a config file", "commandLine": "sed -i 's/localhost/prod.example.com/g' config.yaml", "expectedOutputOrEffect": "All occurrences of 'localhost' in config.yaml are replaced in place", "notes": "macOS requires sed -i '' (empty string after -i) — Linux does not." }
    ],
    "flags": [
      { "flag": "-i", "meaning": "Edit the file in-place (Linux: -i, macOS: -i '')" },
      { "flag": "s/old/new/g", "meaning": "Substitute expression: replace all matches of 'old' with 'new'" }
    ],
    "relatedCommands": ["awk", "grep", "nano"]
  },

  {
    "id": "rsync",
    "command": { "windows": "robocopy", "mac": "rsync", "linux": "rsync" },
    "title": "Sync files efficiently between locations",
    "descriptionShort": "Copy only changed files between directories, locally or over SSH.",
    "descriptionLong": "rsync transfers only the differences between source and destination, making it much faster than a full cp for repeated syncs. Works locally or over SSH. `-avz` is the most common combination: archive mode, verbose, compressed.",
    "searchKeywords": ["rsync", "sync files", "copy changed files", "backup files", "remote sync"],
    "intentKeywords": ["copy only changed files", "sync a folder to a remote server"],
    "category": "Files & Directories", "subcategory": "File management",
    "variants": ["rsync -avz <src> <dest>", "rsync -avz <src> user@host:<dest>"],
    "examples": [
      { "scenario": "Sync a local project folder to a remote server, skipping unchanged files", "commandLine": "rsync -avz ./dist/ ramesh@azvm01:/var/www/app/", "expectedOutputOrEffect": "Transfers only new or modified files in dist/ to the remote server", "notes": "The trailing / on the source is significant: it means 'contents of', not 'the folder itself'." }
    ],
    "flags": [
      { "flag": "-a", "meaning": "Archive mode: recursive + preserve permissions, timestamps, symlinks" },
      { "flag": "-v", "meaning": "Verbose, print each file transferred" },
      { "flag": "-z", "meaning": "Compress data during transfer" },
      { "flag": "--delete", "meaning": "Remove files at the destination that no longer exist at the source" }
    ],
    "relatedCommands": ["scp", "cp"]
  },

  {
    "id": "wc",
    "command": { "windows": "Measure-Object (PowerShell)", "mac": "wc", "linux": "wc" },
    "title": "Count lines, words, or bytes in a file",
    "descriptionShort": "Quickly count lines in a file or the output of a command.",
    "descriptionLong": "`wc` (word count) counts lines (-l), words (-w), or bytes/characters (-c). Most commonly used as `wc -l` to count lines — e.g. how many records in a CSV or how many matching grep results.",
    "searchKeywords": ["wc", "count lines", "line count", "word count", "byte count", "wc -l"],
    "intentKeywords": ["count how many lines are in a file", "count search results"],
    "category": "Files & Directories", "subcategory": "Text editing and processing",
    "variants": ["wc -l <file>", "command | wc -l"],
    "examples": [
      { "scenario": "Count how many records a CSV export has", "commandLine": "wc -l export.csv", "expectedOutputOrEffect": "42001 export.csv", "notes": "The count includes the header line; subtract 1 for pure data rows." },
      { "scenario": "Count how many processes are running", "commandLine": "ps aux | wc -l", "expectedOutputOrEffect": "147", "notes": "Subtract 1 for the header line from ps." }
    ],
    "flags": [
      { "flag": "-l", "meaning": "Count lines" },
      { "flag": "-w", "meaning": "Count words" },
      { "flag": "-c", "meaning": "Count bytes" }
    ],
    "relatedCommands": ["grep", "awk"]
  },

  {
    "id": "sort_uniq",
    "command": { "windows": "Sort-Object | Get-Unique (PowerShell)", "mac": "sort | uniq", "linux": "sort | uniq" },
    "title": "Sort lines and remove duplicates",
    "descriptionShort": "Sort file or piped output alphabetically, and optionally deduplicate.",
    "descriptionLong": "`sort` orders lines alphabetically (or numerically with -n). `uniq` removes adjacent duplicate lines — so it's almost always paired with sort first. `sort -u` is a shorthand for sort + uniq.",
    "searchKeywords": ["sort", "uniq", "deduplicate", "sort unique", "sort lines"],
    "intentKeywords": ["sort a list of values", "remove duplicate lines from output"],
    "category": "Files & Directories", "subcategory": "Text editing and processing",
    "variants": ["sort <file>", "sort <file> | uniq", "sort -u <file>"],
    "examples": [
      { "scenario": "Get a sorted unique list of categories from a CSV column", "commandLine": "awk -F',' '{print $2}' data.csv | sort -u", "expectedOutputOrEffect": "Prints each unique value from column 2, sorted alphabetically", "notes": "sort -u is equivalent to sort | uniq but faster." }
    ],
    "flags": [
      { "flag": "-n", "meaning": "Sort numerically instead of alphabetically" },
      { "flag": "-r", "meaning": "Reverse order" },
      { "flag": "-u", "meaning": "Output only unique lines (sort + uniq in one step)" }
    ],
    "relatedCommands": ["awk", "grep", "cut"]
  },

  {
    "id": "diff",
    "command": { "windows": "fc", "mac": "diff", "linux": "diff" },
    "title": "Show differences between two files",
    "descriptionShort": "Compare two files line by line and show what's changed.",
    "descriptionLong": "diff reports lines that are added, removed, or changed between two files. Use -u for unified format (the same format used in git patches). Works identically on Mac and Linux; Windows uses `fc`.",
    "searchKeywords": ["diff", "compare files", "file differences", "file comparison", "patch"],
    "intentKeywords": ["see what changed between two config files", "compare two versions of a file"],
    "category": "Files & Directories", "subcategory": "Searching and finding",
    "variants": ["diff <file1> <file2>", "diff -u <file1> <file2>", "diff -r <dir1> <dir2>"],
    "examples": [
      { "scenario": "Compare two config files in unified (patch) format", "commandLine": "diff -u config.old.yaml config.new.yaml", "expectedOutputOrEffect": "Shows removed lines prefixed with - and added lines with +, with context lines around them", "notes": "This is the same format as git diff output." }
    ],
    "flags": [
      { "flag": "-u", "meaning": "Unified format with context lines (same as git diff)" },
      { "flag": "-r", "meaning": "Recursive comparison of two directories" }
    ],
    "relatedCommands": ["git diff", "patch"]
  },

  {
    "id": "ln",
    "command": { "windows": "mklink", "mac": "ln -s", "linux": "ln -s" },
    "title": "Create symbolic or hard links",
    "descriptionShort": "Create a symlink that points one path at another file or directory.",
    "descriptionLong": "A symbolic link (symlink) is a pointer to another file or directory. Editing the symlink's contents modifies the original. Useful for making a long path accessible under a short alias, or for version management (e.g. pointing 'current' to a versioned release).",
    "searchKeywords": ["ln", "symlink", "symbolic link", "hard link", "link file"],
    "intentKeywords": ["create a shortcut to a file", "make a symlink"],
    "category": "Files & Directories", "subcategory": "File management",
    "variants": ["ln -s <target> <link-name>", "mklink <link> <target> (Windows cmd)"],
    "examples": [
      { "scenario": "Create a symlink so the app can access config via a predictable short path", "commandLine": "ln -s /etc/myapp/production.conf /etc/myapp/config.conf", "expectedOutputOrEffect": "/etc/myapp/config.conf now points to production.conf — reading one reads the other", "notes": "-s is required for a symlink; without it you get a hard link (less common)." }
    ],
    "flags": [{ "flag": "-s", "meaning": "Create a symbolic (soft) link instead of a hard link" }],
    "relatedCommands": ["ls", "rm"]
  },

  {
    "id": "cut",
    "command": { "windows": "N/A (use PowerShell split)", "mac": "cut", "linux": "cut" },
    "title": "Extract specific columns from delimited text",
    "descriptionShort": "Cut out specific columns or byte ranges from each line of input.",
    "descriptionLong": "`cut` is a simple alternative to awk for extracting columns from consistently-delimited text. Use -d to set the delimiter and -f to choose which fields to keep.",
    "searchKeywords": ["cut", "extract column", "cut delimiter", "field extraction", "csv column"],
    "intentKeywords": ["get the third column from csv output", "extract a field from structured output"],
    "category": "Files & Directories", "subcategory": "Text editing and processing",
    "variants": ["cut -d'<delim>' -f<N> <file>", "command | cut -d':' -f1"],
    "examples": [
      { "scenario": "Extract just the usernames from /etc/passwd", "commandLine": "cut -d':' -f1 /etc/passwd", "expectedOutputOrEffect": "Prints only the first colon-delimited field (username) from each line", "notes": "Use -f1,3 to extract multiple fields." }
    ],
    "flags": [
      { "flag": "-d <delim>", "meaning": "Field delimiter character" },
      { "flag": "-f <N>", "meaning": "Field number(s) to extract (1-based)" }
    ],
    "relatedCommands": ["awk", "grep"]
  },

  {
    "id": "xargs",
    "command": { "windows": "ForEach-Object (PowerShell)", "mac": "xargs", "linux": "xargs" },
    "title": "Build and run commands from piped input",
    "descriptionShort": "Pass lines from stdin as arguments to another command.",
    "descriptionLong": "xargs reads items from stdin and passes them as arguments to a command. Commonly used to pipe find or grep results into commands that don't read from stdin, like rm or cp.",
    "searchKeywords": ["xargs", "pipe arguments", "build command from stdin", "find xargs", "delete matching files"],
    "intentKeywords": ["delete all files matching a find result", "run a command on each line of output"],
    "category": "Files & Directories", "subcategory": "Searching and finding",
    "variants": ["find . -name '*.log' | xargs rm", "cat list.txt | xargs -I{} command {}"],
    "examples": [
      { "scenario": "Delete all .log files found anywhere under /var/log", "commandLine": "find /var/log -name '*.log' -mtime +7 | xargs rm -f", "expectedOutputOrEffect": "All .log files older than 7 days under /var/log are deleted", "notes": "Use find ... -print0 | xargs -0 for filenames containing spaces." }
    ],
    "flags": [
      { "flag": "-I{}", "meaning": "Replace {} in the command with each input item" },
      { "flag": "-0", "meaning": "Input items are null-separated (safe for filenames with spaces)" },
      { "flag": "-n <N>", "meaning": "Pass at most N arguments per command invocation" }
    ],
    "relatedCommands": ["find", "grep"]
  },

  {
    "id": "tee",
    "command": { "windows": "Tee-Object (PowerShell)", "mac": "tee", "linux": "tee" },
    "title": "Write output to file and stdout simultaneously",
    "descriptionShort": "See output on screen while also saving it to a file.",
    "descriptionLong": "`tee` reads from stdin and writes to both stdout and one or more files at the same time. Useful when you want to see a command's output live and save a log file simultaneously.",
    "searchKeywords": ["tee", "save output to file", "log and print", "stdout and file"],
    "intentKeywords": ["save command output to a file while still seeing it", "log a command's output"],
    "category": "Files & Directories", "subcategory": "Text editing and processing",
    "variants": ["command | tee <file>", "command | tee -a <file> (append)"],
    "examples": [
      { "scenario": "Run a deploy script and save its output as a log file", "commandLine": "bash deploy.sh | tee deploy-$(date +%Y%m%d).log", "expectedOutputOrEffect": "Output appears on screen in real time and is also written to a timestamped log file", "notes": "-a appends to the file instead of overwriting it." }
    ],
    "flags": [{ "flag": "-a", "meaning": "Append to the file instead of overwriting" }],
    "relatedCommands": ["grep", "tail"]
  },

  {
    "id": "which",
    "command": { "windows": "where", "mac": "which", "linux": "which" },
    "title": "Locate a command's executable",
    "descriptionShort": "Show the full path of the binary that runs when you type a command name.",
    "descriptionLong": "`which` searches your PATH and prints the absolute path of the first matching executable. Useful to confirm which version of a tool will run, especially when multiple versions are installed.",
    "searchKeywords": ["which", "command location", "find executable", "which python", "which node"],
    "intentKeywords": ["find where a command is installed", "check which version of a tool will run"],
    "category": "Files & Directories", "subcategory": "Searching and finding",
    "variants": ["which <command>", "where <command> (Windows cmd)"],
    "examples": [
      { "scenario": "Confirm which Python interpreter is active", "commandLine": "which python3", "expectedOutputOrEffect": "/usr/local/bin/python3", "notes": "If you get a virtualenv path here, the virtualenv is active." }
    ],
    "flags": [],
    "relatedCommands": ["ls", "find"]
  },

  {
    "id": "zip_unzip",
    "command": { "windows": "Compress-Archive / Expand-Archive (PowerShell)", "mac": "zip / unzip", "linux": "zip / unzip" },
    "title": "Create or extract ZIP archives",
    "descriptionShort": "Compress files into a .zip archive or extract from one.",
    "descriptionLong": "`zip` creates archives compatible with Windows, Mac, and Linux. `unzip` extracts them. Unlike tar, ZIP compresses each file individually rather than as a stream, making it easy to extract single files. Use `unzip -l` to list archive contents without extracting.",
    "searchKeywords": ["zip", "unzip", "zip file", "compress", "extract zip", "zip archive"],
    "intentKeywords": ["create a zip file", "extract a zip archive", "list zip contents"],
    "category": "Files & Directories", "subcategory": "Archiving and compression",
    "variants": ["zip -r <name.zip> <dir>", "unzip <name.zip>", "unzip -l <name.zip>"],
    "examples": [
      { "scenario": "Zip an entire project directory", "commandLine": "zip -r project.zip ./project/", "expectedOutputOrEffect": "Creates project.zip containing all files in project/", "notes": "-r is required to recursively include directory contents." },
      { "scenario": "Preview what's inside a zip without extracting", "commandLine": "unzip -l archive.zip", "expectedOutputOrEffect": "Lists all files and their sizes inside the archive", "notes": "Safe — nothing is extracted." }
    ],
    "flags": [
      { "flag": "-r", "meaning": "(zip) Recursive, include directory contents" },
      { "flag": "-l", "meaning": "(unzip) List archive contents without extracting" },
      { "flag": "-d <dir>", "meaning": "(unzip) Extract into a specific directory" }
    ],
    "relatedCommands": ["tar", "gzip"]
  },

  {
    "id": "vim",
    "command": { "windows": "vim (via Git Bash/WSL)", "mac": "vim", "linux": "vim" },
    "title": "Edit files in Vim",
    "descriptionShort": "Open a file in Vim, a powerful terminal text editor.",
    "descriptionLong": "Vim is a highly configurable modal editor. It has two main modes: Normal (for navigation and commands) and Insert (for typing). Press i to enter Insert mode; Esc to return to Normal; :w to save; :q to quit; :wq to save and quit; :q! to quit without saving.",
    "searchKeywords": ["vim", "vi", "text editor", "edit file", "vim commands", "vim modes"],
    "intentKeywords": ["edit a file in vim", "open vim", "learn vim basics"],
    "category": "Files & Directories", "subcategory": "Text editing and processing",
    "variants": ["vim <file>", "vi <file> (older, less featureful)"],
    "examples": [
      { "scenario": "Open a file, make a change, save, and exit", "commandLine": "vim server.conf", "expectedOutputOrEffect": "Opens server.conf in vim — press i to type, Esc then :wq to save and exit", "notes": "If you get stuck in vim, press Esc then type :q! and press Enter to quit without saving." }
    ],
    "flags": [],
    "relatedCommands": ["nano", "cat", "sed"]
  },

  // ─── SSH additions ────────────────────────────────────────────────────
  {
    "id": "ssh_keygen",
    "command": { "windows": "ssh-keygen", "mac": "ssh-keygen", "linux": "ssh-keygen" },
    "title": "Generate an SSH key pair",
    "descriptionShort": "Create a public/private key pair for passwordless SSH authentication.",
    "descriptionLong": "Generates an RSA, ED25519, or ECDSA key pair. The public key (~/.ssh/id_ed25519.pub) goes on the server; the private key (~/.ssh/id_ed25519) stays on your machine. ED25519 is the modern recommended algorithm.",
    "searchKeywords": ["ssh-keygen", "generate ssh key", "create ssh key", "ssh key pair", "public key", "private key"],
    "intentKeywords": ["create ssh keys", "set up key-based ssh authentication"],
    "category": "Networking", "subcategory": "SSH and remote access",
    "variants": ["ssh-keygen -t ed25519 -C 'email@example.com'", "ssh-keygen -t rsa -b 4096"],
    "examples": [
      { "scenario": "Generate a new ED25519 key with a comment", "commandLine": "ssh-keygen -t ed25519 -C 'ramesh@work'", "expectedOutputOrEffect": "Creates ~/.ssh/id_ed25519 (private) and ~/.ssh/id_ed25519.pub (public)", "notes": "Use a strong passphrase when prompted for extra security." }
    ],
    "flags": [
      { "flag": "-t <type>", "meaning": "Key type: ed25519 (recommended), rsa, ecdsa" },
      { "flag": "-b <bits>", "meaning": "Key length in bits (relevant for rsa, e.g. 4096)" },
      { "flag": "-C <comment>", "meaning": "Descriptive comment embedded in the public key" },
      { "flag": "-f <file>", "meaning": "Output file path (default ~/.ssh/id_<type>)" }
    ],
    "relatedCommands": ["ssh-copy-id", "ssh"]
  },

  {
    "id": "ssh_copy_id",
    "command": { "windows": "N/A (manually append to ~/.ssh/authorized_keys)", "mac": "ssh-copy-id", "linux": "ssh-copy-id" },
    "title": "Install your public key on a remote server",
    "descriptionShort": "Copy your public key to a remote host so you can SSH without a password.",
    "descriptionLong": "`ssh-copy-id` appends your local public key to ~/.ssh/authorized_keys on the remote host. After this, SSH will use key-based authentication automatically and you won't need to type a password.",
    "searchKeywords": ["ssh-copy-id", "copy public key", "passwordless ssh", "authorized keys"],
    "intentKeywords": ["set up passwordless ssh login", "copy ssh key to server"],
    "category": "Networking", "subcategory": "SSH and remote access",
    "variants": ["ssh-copy-id <user@host>", "ssh-copy-id -i ~/.ssh/id_ed25519.pub <user@host>"],
    "examples": [
      { "scenario": "Install your key on a new VM so you can log in without a password", "commandLine": "ssh-copy-id ramesh@azvm01.internal", "expectedOutputOrEffect": "Your public key is appended to ramesh@azvm01.internal:~/.ssh/authorized_keys", "notes": "You'll be prompted for the password once; after that you won't need it." }
    ],
    "flags": [{ "flag": "-i <keyfile>", "meaning": "Specify which public key file to install (default: ~/.ssh/id_*.pub)" }],
    "relatedCommands": ["ssh-keygen", "ssh"]
  },

  {
    "id": "ssh_tunnel_local",
    "command": { "windows": "ssh -L", "mac": "ssh -L", "linux": "ssh -L" },
    "title": "SSH local port forwarding",
    "descriptionShort": "Forward a local port through an SSH tunnel to a remote service.",
    "descriptionLong": "Local port forwarding (`ssh -L`) binds a port on your local machine and tunnels all traffic through the SSH connection to a host:port that the remote machine can reach. This lets you access private services (databases, dashboards) on a remote network as if they were running locally.",
    "searchKeywords": ["ssh port forwarding", "ssh tunnel", "ssh -L", "local port forwarding", "tunnel database"],
    "intentKeywords": ["access a remote database locally via ssh", "create an ssh tunnel to a private service"],
    "category": "Networking", "subcategory": "SSH and remote access",
    "variants": ["ssh -L <localPort>:<remoteHost>:<remotePort> <user@jumphost>", "ssh -L 5432:db.internal:5432 ramesh@bastion"],
    "examples": [
      { "scenario": "Access a private Postgres DB at db.internal:5432 through a bastion host", "commandLine": "ssh -L 5432:db.internal:5432 ramesh@bastion.example.com", "expectedOutputOrEffect": "You can now connect to postgres on localhost:5432 — traffic tunnels through bastion to db.internal", "notes": "Add -N to avoid opening a shell (just the tunnel). Add -f to background it." }
    ],
    "flags": [
      { "flag": "-L <lPort>:<rHost>:<rPort>", "meaning": "Forward local port to remote host:port via the SSH server" },
      { "flag": "-N", "meaning": "Don't execute a remote command — keep the tunnel open only" },
      { "flag": "-f", "meaning": "Go to background immediately after authentication" }
    ],
    "relatedCommands": ["ssh", "ssh_tunnel_remote"]
  },

  {
    "id": "ssh_tunnel_remote",
    "command": { "windows": "ssh -R", "mac": "ssh -R", "linux": "ssh -R" },
    "title": "SSH remote port forwarding",
    "descriptionShort": "Expose a local service on a port of the remote server.",
    "descriptionLong": "Remote port forwarding (`ssh -R`) binds a port on the remote SSH server and tunnels it back to a port on your local machine (or another host your machine can reach). Used to temporarily expose a local dev server to the internet via a public server.",
    "searchKeywords": ["ssh -R", "remote port forwarding", "expose local port", "ssh reverse tunnel"],
    "intentKeywords": ["expose my local server on a remote machine", "reverse tunnel via ssh"],
    "category": "Networking", "subcategory": "SSH and remote access",
    "variants": ["ssh -R <remotePort>:localhost:<localPort> <user@remoteHost>"],
    "examples": [
      { "scenario": "Let teammates access your local dev server via a public machine", "commandLine": "ssh -R 8080:localhost:3000 ramesh@pub.example.com", "expectedOutputOrEffect": "Anyone connecting to pub.example.com:8080 is forwarded to your local :3000", "notes": "The remote host's GatewayPorts must be enabled in sshd_config for external access." }
    ],
    "flags": [
      { "flag": "-R <rPort>:localhost:<lPort>", "meaning": "Forward remote port to local port via the SSH connection" }
    ],
    "relatedCommands": ["ssh", "ssh_tunnel_local"]
  },

  {
    "id": "sftp",
    "command": { "windows": "sftp", "mac": "sftp", "linux": "sftp" },
    "title": "Secure interactive file transfer",
    "descriptionShort": "Open an interactive file transfer session over SSH.",
    "descriptionLong": "SFTP (SSH File Transfer Protocol) provides an interactive prompt for uploading and downloading files over an encrypted SSH connection. Common commands inside the session: `get` to download, `put` to upload, `ls` to list remote files, `lcd` to change local directory.",
    "searchKeywords": ["sftp", "secure ftp", "transfer files ssh", "file transfer", "sftp get put"],
    "intentKeywords": ["transfer files interactively over ssh", "download files from a server using sftp"],
    "category": "Networking", "subcategory": "SSH and remote access",
    "variants": ["sftp <user@host>", "sftp -i <keyfile> <user@host>"],
    "examples": [
      { "scenario": "Connect to a server and download a file", "commandLine": "sftp ramesh@azvm01.internal\nget /var/data/export.csv ./export.csv", "expectedOutputOrEffect": "Opens an sftp session, then downloads export.csv to the local directory", "notes": "Type help inside the sftp shell to see all available commands." }
    ],
    "flags": [{ "flag": "-i <keyfile>", "meaning": "Use a specific private key" }],
    "relatedCommands": ["scp", "ssh", "rsync"]
  },

  // ─── Networking additions ────────────────────────────────────────────
  {
    "id": "dig",
    "command": { "windows": "nslookup", "mac": "dig", "linux": "dig" },
    "title": "Look up DNS records",
    "descriptionShort": "Query DNS to resolve a hostname or inspect its records.",
    "descriptionLong": "`dig` (Domain Information Groper) queries DNS servers and prints detailed results. More informative than ping for diagnosing DNS issues. `dig @8.8.8.8` forces a query against a specific DNS server. Common record types: A, AAAA, MX, CNAME, TXT.",
    "searchKeywords": ["dig", "nslookup", "dns lookup", "resolve hostname", "dns record", "mx record", "cname"],
    "intentKeywords": ["look up a dns record", "check what ip a domain resolves to", "debug dns"],
    "category": "Networking", "subcategory": "Networking",
    "variants": ["dig <domain>", "dig <domain> MX", "dig @8.8.8.8 <domain>", "nslookup <domain> (Windows/Mac)"],
    "examples": [
      { "scenario": "Check what IP a domain resolves to", "commandLine": "dig api.example.com", "expectedOutputOrEffect": "Returns the A record (IPv4 address) and the DNS server that answered", "notes": "The ANSWER SECTION shows the resolved records." }
    ],
    "flags": [
      { "flag": "+short", "meaning": "Print only the answer (no verbose metadata)" },
      { "flag": "@<server>", "meaning": "Use a specific DNS server (e.g. @8.8.8.8 for Google)" }
    ],
    "relatedCommands": ["ping", "curl"]
  },

  {
    "id": "wget",
    "command": { "windows": "curl -O / Invoke-WebRequest", "mac": "wget", "linux": "wget" },
    "title": "Download files from the web",
    "descriptionShort": "Non-interactive file downloader — simpler than curl for just saving a file.",
    "descriptionLong": "wget downloads files from HTTP/HTTPS/FTP URLs. Unlike curl, it defaults to saving the file locally (no redirect needed). Supports recursive downloads, resuming interrupted transfers, and mirroring websites.",
    "searchKeywords": ["wget", "download file", "http download", "download url", "wget recursive"],
    "intentKeywords": ["download a file from a url to disk", "download and save a remote file"],
    "category": "Networking", "subcategory": "Networking",
    "variants": ["wget <url>", "wget -O <filename> <url>", "wget -c <url> (resume)"],
    "examples": [
      { "scenario": "Download a remote release archive to disk", "commandLine": "wget -O clickhouse-installer.tgz https://example.com/clickhouse-v24.tar.gz", "expectedOutputOrEffect": "Downloads the file and saves it as clickhouse-installer.tgz", "notes": "curl -O or curl -L does the same thing on systems without wget." }
    ],
    "flags": [
      { "flag": "-O <file>", "meaning": "Save to a specific local filename instead of the URL-derived name" },
      { "flag": "-c", "meaning": "Continue/resume an interrupted download" },
      { "flag": "-q", "meaning": "Quiet mode — suppress progress output" }
    ],
    "relatedCommands": ["curl", "scp"]
  },

  {
    "id": "nc",
    "command": { "windows": "nc (via ncat/nmap or WSL)", "mac": "nc", "linux": "nc" },
    "title": "Test TCP/UDP ports with Netcat",
    "descriptionShort": "Check if a remote port is open or create simple TCP connections.",
    "descriptionLong": "Netcat (`nc`) is a versatile networking tool. The most common use is port-checking: `nc -zv host port` tests whether a remote port accepts connections without sending any data. Also used to transfer data, create simple servers, and debug network pipes.",
    "searchKeywords": ["nc", "netcat", "check port open", "test connection", "tcp port test", "nc -zv"],
    "intentKeywords": ["check if a remote port is open", "test tcp connectivity"],
    "category": "Networking", "subcategory": "Networking",
    "variants": ["nc -zv <host> <port>", "nc -zv <host> <startPort>-<endPort>"],
    "examples": [
      { "scenario": "Verify that a database port is reachable from this machine", "commandLine": "nc -zv db.internal 5432", "expectedOutputOrEffect": "Connection to db.internal 5432 port [tcp/postgresql] succeeded!", "notes": "-z means 'scan only, send no data'; -v means verbose (print result)." }
    ],
    "flags": [
      { "flag": "-z", "meaning": "Port scan mode — connect and disconnect immediately, send no data" },
      { "flag": "-v", "meaning": "Verbose output" }
    ],
    "relatedCommands": ["ss", "curl", "ping"]
  },

  {
    "id": "traceroute",
    "command": { "windows": "tracert", "mac": "traceroute", "linux": "traceroute" },
    "title": "Trace the network path to a host",
    "descriptionShort": "Show each hop between your machine and a remote host.",
    "descriptionLong": "traceroute sends packets with incrementally larger TTL values to reveal each intermediate router between you and the destination. Useful for diagnosing where in the network a connection is slow or failing.",
    "searchKeywords": ["traceroute", "tracert", "network path", "routing", "hops", "network debug"],
    "intentKeywords": ["trace the route to a server", "find where a connection drops"],
    "category": "Networking", "subcategory": "Networking",
    "variants": ["traceroute <host>", "tracert <host> (Windows)"],
    "examples": [
      { "scenario": "Diagnose why a remote server is slow to connect", "commandLine": "traceroute api.example.com", "expectedOutputOrEffect": "Shows each hop with its IP address and round-trip time — spikes indicate the slow segment", "notes": "* * * means a hop is not responding, which is common and not necessarily a problem." }
    ],
    "flags": [],
    "relatedCommands": ["ping", "dig"]
  },

  // ─── System & Processes additions ───────────────────────────────────
  {
    "id": "lsof",
    "command": { "windows": "netstat -ano / Get-NetTCPConnection", "mac": "lsof", "linux": "lsof" },
    "title": "List open files and ports",
    "descriptionShort": "See which processes have a file open, or which process is using a port.",
    "descriptionLong": "`lsof` (list open files) lists every file descriptor open by every process. Most commonly used to find which process owns a port (`lsof -i :<port>`) or what files a specific process has open (`lsof -p <pid>`).",
    "searchKeywords": ["lsof", "list open files", "find port owner", "who is using this port", "open file handles"],
    "intentKeywords": ["find what's using port 8080", "list open files for a process"],
    "category": "System & Processes", "subcategory": "System monitoring and management",
    "variants": ["lsof -i :<port>", "lsof -p <pid>", "lsof +D <directory>"],
    "examples": [
      { "scenario": "Find which process is listening on port 8080", "commandLine": "lsof -i :8080", "expectedOutputOrEffect": "Shows the process name, PID, and connection info for everything using port 8080", "notes": "Equivalent to ss -ltnp | grep 8080 but works on Mac too." }
    ],
    "flags": [
      { "flag": "-i :<port>", "meaning": "Show processes using a specific port" },
      { "flag": "-p <pid>", "meaning": "Show files opened by a specific process" }
    ],
    "relatedCommands": ["ss", "ps", "kill"]
  },

  {
    "id": "du",
    "command": { "windows": "Get-ChildItem | Measure-Object", "mac": "du -sh", "linux": "du -sh" },
    "title": "Show disk usage of directories",
    "descriptionShort": "See how much disk space directories and their contents consume.",
    "descriptionLong": "`du` (disk usage) recursively calculates the size of directories. `-s` shows only the total for each argument (no subdirectory breakdown). `-h` makes sizes human-readable. Combine with `sort` to find the largest directories.",
    "searchKeywords": ["du", "directory size", "folder size", "disk usage", "du -sh", "find large directories"],
    "intentKeywords": ["how big is this directory", "find what's using disk space"],
    "category": "System & Processes", "subcategory": "System monitoring and management",
    "variants": ["du -sh <dir>", "du -h --max-depth=1 <dir>"],
    "examples": [
      { "scenario": "Find the largest first-level subdirectories under /var", "commandLine": "du -h --max-depth=1 /var | sort -rh | head -10", "expectedOutputOrEffect": "Lists the 10 largest directories under /var sorted by size", "notes": "--max-depth avoids recursing too deep; sort -rh sorts human-readable sizes in reverse." }
    ],
    "flags": [
      { "flag": "-s", "meaning": "Summary — show total size only, not per-subdirectory breakdown" },
      { "flag": "-h", "meaning": "Human-readable sizes" },
      { "flag": "--max-depth=<N>", "meaning": "Limit recursion depth" }
    ],
    "relatedCommands": ["df", "ls"]
  },

  {
    "id": "nohup",
    "command": { "windows": "Start-Process -NoNewWindow (PowerShell)", "mac": "nohup", "linux": "nohup" },
    "title": "Keep a process running after logout",
    "descriptionShort": "Run a command that survives closing the SSH session or terminal.",
    "descriptionLong": "`nohup` (no hangup) makes a process ignore the SIGHUP signal that is sent when your terminal closes. Output goes to nohup.out by default. Combine with & to immediately background it.",
    "searchKeywords": ["nohup", "background process", "persistent process", "run after logout", "detach process"],
    "intentKeywords": ["keep a process running after i close ssh", "run a long job in the background"],
    "category": "System & Processes", "subcategory": "Running commands",
    "variants": ["nohup <command> &", "nohup <command> > output.log 2>&1 &"],
    "examples": [
      { "scenario": "Start a long data migration script that outlives the SSH session", "commandLine": "nohup python migrate.py > migrate.log 2>&1 &", "expectedOutputOrEffect": "The script runs in the background; its output goes to migrate.log even after you log out", "notes": "Redirect to a file explicitly — nohup.out can accumulate a lot of data if you forget." }
    ],
    "flags": [],
    "relatedCommands": ["jobs_fg", "screen", "tmux"]
  },

  {
    "id": "screen",
    "command": { "windows": "N/A (use WSL or PowerShell background jobs)", "mac": "screen", "linux": "screen" },
    "title": "Persistent terminal sessions with Screen",
    "descriptionShort": "Create a terminal session that you can detach from and resume later.",
    "descriptionLong": "GNU Screen lets you create named terminal sessions that persist independently of your SSH connection. Start a session, detach (Ctrl+A, D), log out, then reattach later to find everything still running. Older alternative to tmux.",
    "searchKeywords": ["screen", "terminal multiplexer", "detach session", "persistent session", "gnu screen"],
    "intentKeywords": ["keep my terminal session running after disconnecting", "run a long job and come back later"],
    "category": "System & Processes", "subcategory": "Running commands",
    "variants": ["screen", "screen -S <name>", "screen -r <name>", "screen -ls"],
    "examples": [
      { "scenario": "Start a named session, start a job, detach, and come back later", "commandLine": "screen -S etl-job\npython run_etl.py\n# Ctrl+A, D to detach\nscreen -r etl-job", "expectedOutputOrEffect": "The ETL job keeps running while detached; reattaching shows the live output again", "notes": "Ctrl+A then D detaches. Ctrl+A then K (then y) kills the session." }
    ],
    "flags": [
      { "flag": "-S <name>", "meaning": "Give the session a name" },
      { "flag": "-r <name>", "meaning": "Reattach to an existing session" },
      { "flag": "-ls", "meaning": "List all available sessions" }
    ],
    "relatedCommands": ["tmux", "nohup"]
  },

  {
    "id": "tmux",
    "command": { "windows": "N/A (use WSL)", "mac": "tmux", "linux": "tmux" },
    "title": "Persistent terminal sessions with tmux",
    "descriptionShort": "Modern terminal multiplexer: split panes, multiple windows, detach and reattach.",
    "descriptionLong": "tmux is the modern replacement for screen. It supports multiple windows and split panes in a single session, and sessions persist after disconnect. Prefix key is Ctrl+B by default. Most teams prefer tmux over screen for new setups.",
    "searchKeywords": ["tmux", "terminal multiplexer", "split pane", "multiple windows", "persistent terminal", "detach tmux"],
    "intentKeywords": ["split terminal panes", "keep session alive after ssh disconnect", "run multiple things in one terminal"],
    "category": "System & Processes", "subcategory": "Running commands",
    "variants": ["tmux new -s <name>", "tmux attach -t <name>", "tmux ls"],
    "examples": [
      { "scenario": "Start a named session, split the window, and detach", "commandLine": "tmux new -s dev\n# Ctrl+B, % to split vertically\n# Ctrl+B, D to detach\ntmux attach -t dev", "expectedOutputOrEffect": "Reattaching shows both panes with their outputs still running", "notes": "Ctrl+B then ? shows all keybindings." }
    ],
    "flags": [],
    "relatedCommands": ["screen", "nohup"]
  },

  {
    "id": "watch",
    "command": { "windows": "while ($true) { <command>; Start-Sleep 2 } (PowerShell)", "mac": "watch", "linux": "watch" },
    "title": "Repeat a command at intervals",
    "descriptionShort": "Run a command every N seconds and show its output, updating in place.",
    "descriptionLong": "`watch` repeatedly executes a command (default every 2 seconds) and displays its output fullscreen, refreshing in place. Useful for monitoring something that changes over time without having to keep re-running the command manually.",
    "searchKeywords": ["watch", "repeat command", "monitor output", "refresh command", "watch command"],
    "intentKeywords": ["run a command every few seconds", "monitor a changing file or process list"],
    "category": "System & Processes", "subcategory": "Running commands",
    "variants": ["watch <command>", "watch -n 5 <command>"],
    "examples": [
      { "scenario": "Watch the number of running Docker containers update every 3 seconds", "commandLine": "watch -n 3 'docker ps --format \"table {{.Names}}\\t{{.Status}}\"'", "expectedOutputOrEffect": "Terminal refreshes every 3 seconds with the current container list", "notes": "Press Ctrl+C to stop." }
    ],
    "flags": [{ "flag": "-n <N>", "meaning": "Interval in seconds between runs (default 2)" }],
    "relatedCommands": ["top", "ps"]
  },

  {
    "id": "env",
    "command": { "windows": "Get-ChildItem Env:", "mac": "env", "linux": "env" },
    "title": "Print all environment variables",
    "descriptionShort": "List every environment variable visible to the current shell.",
    "descriptionLong": "`env` prints all current environment variables as KEY=VALUE pairs. Pipe to grep to find a specific one. Also used to run a command with a temporary environment change: `env KEY=value command`.",
    "searchKeywords": ["env", "environment variables", "list env vars", "printenv", "print environment"],
    "intentKeywords": ["see all environment variables", "check what env vars are set"],
    "category": "System & Processes", "subcategory": "System information",
    "variants": ["env", "env | grep <KEY>", "printenv <KEY>"],
    "examples": [
      { "scenario": "Check if a specific environment variable is set", "commandLine": "env | grep API_KEY", "expectedOutputOrEffect": "API_KEY=abc123", "notes": "If nothing prints, the variable is not set in this shell session." }
    ],
    "flags": [],
    "relatedCommands": ["export", "alias"]
  },

  // ─── Git additions ────────────────────────────────────────────────────
  {
    "id": "git_rebase",
    "command": { "windows": "git rebase", "mac": "git rebase", "linux": "git rebase" },
    "title": "Rebase commits onto another branch",
    "descriptionShort": "Replay your commits on top of another branch for a cleaner history.",
    "descriptionLong": "Rebase moves your commits to start from the tip of another branch, rewriting their hashes. Unlike merge, it produces a linear history. Interactive rebase (`-i`) lets you reorder, squash, or edit individual commits.",
    "searchKeywords": ["git rebase", "rebase branch", "squash commits", "interactive rebase", "git -i rebase"],
    "intentKeywords": ["rebase onto main", "squash my commits", "clean up commit history"],
    "category": "Git", "subcategory": "Branching and Merging",
    "variants": ["git rebase main", "git rebase -i HEAD~<N>"],
    "examples": [
      { "scenario": "Squash the last 3 commits into one before opening a PR", "commandLine": "git rebase -i HEAD~3", "expectedOutputOrEffect": "Opens an editor listing the last 3 commits — change 'pick' to 'squash' on the ones to merge", "notes": "Use 'fixup' instead of 'squash' to discard the commit message." }
    ],
    "flags": [{ "flag": "-i", "meaning": "Interactive mode — edit, squash, or reorder commits" }],
    "relatedCommands": ["git merge", "git log", "git push"]
  },

  {
    "id": "git_reset",
    "command": { "windows": "git reset", "mac": "git reset", "linux": "git reset" },
    "title": "Undo commits or unstage changes",
    "descriptionShort": "Move HEAD to a previous commit, optionally discarding or keeping changes.",
    "descriptionLong": "`git reset` moves HEAD (and optionally the index/working tree) to a previous commit. --soft keeps your changes staged, --mixed (default) unstages them but keeps files, --hard discards everything.",
    "searchKeywords": ["git reset", "undo commit", "unstage file", "reset HEAD", "git reset --hard", "git reset --soft"],
    "intentKeywords": ["undo my last commit", "unstage files", "discard local changes"],
    "category": "Git", "subcategory": "Create Project",
    "variants": ["git reset HEAD~1 (undo last commit, keep changes)", "git reset --soft HEAD~1", "git reset --hard HEAD~1"],
    "examples": [
      { "scenario": "Undo the last commit but keep the changes to edit and recommit", "commandLine": "git reset --soft HEAD~1", "expectedOutputOrEffect": "The last commit is gone; all its changes are staged and ready to be re-committed", "notes": "Use --hard to discard the changes entirely — there's no undo for that." }
    ],
    "flags": [
      { "flag": "--soft", "meaning": "Undo commit; keep changes staged" },
      { "flag": "--mixed", "meaning": "Undo commit; keep changes unstaged (default)" },
      { "flag": "--hard", "meaning": "Undo commit; discard all changes permanently" }
    ],
    "relatedCommands": ["git revert", "git stash", "git commit"]
  },

  {
    "id": "git_revert",
    "command": { "windows": "git revert", "mac": "git revert", "linux": "git revert" },
    "title": "Safely undo a commit by adding a new one",
    "descriptionShort": "Create a new commit that reverses the changes of an existing commit.",
    "descriptionLong": "Unlike `git reset`, `git revert` doesn't rewrite history — it adds a new commit that undoes the effect of a previous one. The safe way to undo changes that have already been pushed to a shared remote branch.",
    "searchKeywords": ["git revert", "undo pushed commit", "safe undo", "reverse commit"],
    "intentKeywords": ["undo a commit that's already been pushed", "safely revert a change on main"],
    "category": "Git", "subcategory": "Inspecting Revisions",
    "variants": ["git revert <commit-hash>", "git revert HEAD"],
    "examples": [
      { "scenario": "Revert a bad hotfix that was already pushed to main", "commandLine": "git revert abc1234\ngit push", "expectedOutputOrEffect": "A new commit is added that reverses the changes from abc1234, then pushed", "notes": "Anyone who has pulled the bad commit will get the fix on their next pull." }
    ],
    "flags": [{ "flag": "--no-commit", "meaning": "Stage the revert changes without creating a commit immediately" }],
    "relatedCommands": ["git reset", "git log"]
  },

  {
    "id": "git_cherry_pick",
    "command": { "windows": "git cherry-pick", "mac": "git cherry-pick", "linux": "git cherry-pick" },
    "title": "Apply a specific commit to the current branch",
    "descriptionShort": "Copy an individual commit from any branch onto the branch you're on.",
    "descriptionLong": "`git cherry-pick` applies the diff from a specific commit to the current HEAD without merging the entire branch. Useful for backporting a fix to an older release branch or grabbing a single feature commit.",
    "searchKeywords": ["git cherry-pick", "copy commit", "backport", "apply single commit"],
    "intentKeywords": ["apply one commit from another branch", "backport a fix to a release branch"],
    "category": "Git", "subcategory": "Branching and Merging",
    "variants": ["git cherry-pick <hash>", "git cherry-pick <hash1>..<hash2>"],
    "examples": [
      { "scenario": "Backport a security fix from main to a release/2.x branch", "commandLine": "git checkout release/2.x\ngit cherry-pick a3b9c12", "expectedOutputOrEffect": "The fix commit is replayed on release/2.x", "notes": "If there are conflicts, resolve them then run git cherry-pick --continue." }
    ],
    "flags": [],
    "relatedCommands": ["git rebase", "git merge"]
  },

  {
    "id": "git_tag",
    "command": { "windows": "git tag", "mac": "git tag", "linux": "git tag" },
    "title": "Tag a release commit",
    "descriptionShort": "Mark a specific commit with a version label.",
    "descriptionLong": "Tags mark important points in history — typically releases. Annotated tags (`-a`) include a message and are the recommended type for releases. Push tags explicitly with `git push --tags` since `git push` doesn't include them by default.",
    "searchKeywords": ["git tag", "create tag", "release tag", "version tag", "git annotated tag"],
    "intentKeywords": ["tag a release", "create a version tag", "push a tag to github"],
    "category": "Git", "subcategory": "Inspecting Revisions",
    "variants": ["git tag v1.0.0", "git tag -a v1.0.0 -m 'Release 1.0.0'", "git push --tags"],
    "examples": [
      { "scenario": "Create an annotated tag and push it to trigger a CI release pipeline", "commandLine": "git tag -a v2.3.0 -m 'Release 2.3.0'\ngit push origin v2.3.0", "expectedOutputOrEffect": "Tag v2.3.0 appears on GitHub and any tag-triggered CI pipeline runs", "notes": "git push --tags pushes all tags; git push origin <tag> pushes a single one." }
    ],
    "flags": [
      { "flag": "-a", "meaning": "Create an annotated tag with a message" },
      { "flag": "-m", "meaning": "Tag message (used with -a)" },
      { "flag": "-d", "meaning": "Delete a local tag" }
    ],
    "relatedCommands": ["git log", "git push"]
  },

  {
    "id": "git_remote",
    "command": { "windows": "git remote", "mac": "git remote", "linux": "git remote" },
    "title": "Manage remote connections",
    "descriptionShort": "Add, remove, rename, or list remote repositories.",
    "descriptionLong": "Remotes are aliases for the URLs of remote repositories. `origin` is the conventional name for the remote you cloned from. `upstream` is commonly used for the original repo when working with forks.",
    "searchKeywords": ["git remote", "add remote", "list remotes", "remote url", "git origin", "git upstream"],
    "intentKeywords": ["add a new remote to my repo", "see what remotes are configured", "change the remote url"],
    "category": "Git", "subcategory": "Merging Upstream",
    "variants": ["git remote -v", "git remote add <name> <url>", "git remote set-url origin <url>", "git remote remove <name>"],
    "examples": [
      { "scenario": "Check all configured remotes and their URLs", "commandLine": "git remote -v", "expectedOutputOrEffect": "origin  git@github.com:you/repo.git (fetch)\norigin  git@github.com:you/repo.git (push)", "notes": "Use git remote set-url origin <url> to update the URL." }
    ],
    "flags": [{ "flag": "-v", "meaning": "Show the URL for each remote (verbose)" }],
    "relatedCommands": ["git push", "git pull"]
  },

  {
    "id": "git_config",
    "command": { "windows": "git config", "mac": "git config", "linux": "git config" },
    "title": "Configure Git settings",
    "descriptionShort": "Set your name, email, editor, and other Git preferences.",
    "descriptionLong": "git config sets options at global (~/.gitconfig) or repository level. At minimum, set user.name and user.email so commits are attributed correctly. --global applies to all repos for your user; without it, the setting applies only to the current repo.",
    "searchKeywords": ["git config", "git username", "git email", "configure git", "global git config"],
    "intentKeywords": ["set my git username and email", "configure the default git editor"],
    "category": "Git", "subcategory": "Create Project",
    "variants": ["git config --global user.name '<name>'", "git config --global user.email '<email>'", "git config --global core.editor vim"],
    "examples": [
      { "scenario": "Set up global name and email for the first time", "commandLine": "git config --global user.name 'Ramesh Pokhrel'\ngit config --global user.email 'ramesh@example.com'", "expectedOutputOrEffect": "All future commits from this machine are attributed to this name/email", "notes": "git config --list to verify current settings." }
    ],
    "flags": [{ "flag": "--global", "meaning": "Apply to all repositories for the current user (~/.gitconfig)" }],
    "relatedCommands": ["git commit", "git log"]
  },

  {
    "id": "git_clean",
    "command": { "windows": "git clean", "mac": "git clean", "linux": "git clean" },
    "title": "Remove untracked files",
    "descriptionShort": "Delete files that are not tracked by Git from the working directory.",
    "descriptionLong": "`git clean` removes untracked files (files not in .gitignore and not staged/committed). -n does a dry run first. -f actually deletes. -d also removes untracked directories. Always run with -n first.",
    "searchKeywords": ["git clean", "remove untracked files", "clean working directory", "delete untracked"],
    "intentKeywords": ["remove all untracked files", "clean up generated build artifacts"],
    "category": "Git", "subcategory": "Create Project",
    "variants": ["git clean -n (dry run)", "git clean -fd"],
    "examples": [
      { "scenario": "Preview then delete all untracked files and directories", "commandLine": "git clean -n -fd\ngit clean -fd", "expectedOutputOrEffect": "First command lists what would be deleted; second command actually removes them", "notes": "Always do -n first — this operation cannot be undone." }
    ],
    "flags": [
      { "flag": "-n", "meaning": "Dry run — show what would be deleted without deleting" },
      { "flag": "-f", "meaning": "Force deletion (required by default unless clean.requireForce is false)" },
      { "flag": "-d", "meaning": "Also remove untracked directories" }
    ],
    "relatedCommands": ["git status", "git reset"]
  },

  // ─── Make ─────────────────────────────────────────────────────────────
  {
    "id": "make",
    "command": { "windows": "make (via MSYS2/MinGW/WSL)", "mac": "make", "linux": "make" },
    "title": "Build a project using a Makefile",
    "descriptionShort": "Run build targets defined in a Makefile.",
    "descriptionLong": "`make` reads a Makefile and executes the rules for the requested target (default: first target). Each target specifies commands to run and dependencies that must be built first. Widely used for C/C++ projects, but also common for scripting any multi-step build or dev workflow.",
    "searchKeywords": ["make", "makefile", "build project", "make target", "run make"],
    "intentKeywords": ["build a c or c++ project", "run a makefile target"],
    "category": "Compiling & Running", "subcategory": "Build Tools",
    "variants": ["make", "make <target>", "make -C <dir> <target>"],
    "examples": [
      { "scenario": "Build the default target", "commandLine": "make", "expectedOutputOrEffect": "Runs the first target in the Makefile, typically 'all', compiling the project", "notes": "If nothing has changed since the last build, make skips up-to-date targets." },
      { "scenario": "Run only the test target", "commandLine": "make test", "expectedOutputOrEffect": "Executes the commands under the 'test' target in the Makefile", "notes": "make is not limited to compilation — teams use it for testing, linting, deploying, etc." }
    ],
    "flags": [
      { "flag": "-j <N>", "meaning": "Run N jobs in parallel for faster builds" },
      { "flag": "-n", "meaning": "Dry run — print commands without running them" },
      { "flag": "-C <dir>", "meaning": "Change to directory before reading the Makefile" }
    ],
    "relatedCommands": ["cmake", "g++"]
  },

  {
    "id": "make_clean_install",
    "command": { "windows": "make clean / make install (via MSYS2/WSL)", "mac": "make clean / make install", "linux": "make clean / make install" },
    "title": "Clean build artifacts or install",
    "descriptionShort": "Remove compiled files with 'make clean', or install with 'make install'.",
    "descriptionLong": "`make clean` removes previously compiled object files and binaries so the next `make` does a completely fresh build. `make install` copies the built binaries and libraries to system directories (often /usr/local). Both depend on the targets being defined in the Makefile.",
    "searchKeywords": ["make clean", "make install", "clean build", "install from source", "build from source"],
    "intentKeywords": ["clean build artifacts", "install a program built from source"],
    "category": "Compiling & Running", "subcategory": "Build Tools",
    "variants": ["make clean", "sudo make install"],
    "examples": [
      { "scenario": "Force a clean rebuild after changing a header file", "commandLine": "make clean && make", "expectedOutputOrEffect": "Removes all .o and binary files, then rebuilds everything from scratch", "notes": "Necessary when incremental builds give confusing results after major changes." },
      { "scenario": "Install a tool built from source", "commandLine": "sudo make install", "expectedOutputOrEffect": "Copies the compiled binary to /usr/local/bin (or the prefix configured with ./configure)", "notes": "sudo is usually required to write to /usr/local/." }
    ],
    "flags": [],
    "relatedCommands": ["make", "cmake", "g++"]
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

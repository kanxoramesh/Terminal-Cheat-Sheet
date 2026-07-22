import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const filePath = path.join(__dirname, '..', 'public', 'commands.json');

const NEW_COMMANDS = [

  // ─── System & Processes — missing ─────────────────────────────────
  {
    "id": "pgrep_pkill",
    "command": { "windows": "tasklist / taskkill (cmd)", "mac": "pgrep / pkill", "linux": "pgrep / pkill" },
    "title": "Find or kill processes by name",
    "descriptionShort": "Search for a process by name and optionally kill it — without needing its PID first.",
    "descriptionLong": "`pgrep` finds the PID(s) of processes matching a name pattern. `pkill` does the same search but sends a signal (default SIGTERM) to each match. Much faster than `ps aux | grep` + `kill` when you know the process name.",
    "searchKeywords": ["pgrep", "pkill", "find process by name", "kill process by name", "taskkill"],
    "intentKeywords": ["find pid by name", "kill a process by name without knowing its pid"],
    "category": "System & Processes", "subcategory": "System monitoring and management",
    "variants": ["pgrep <name>", "pkill <name>", "pkill -9 <name>", "pgrep -l <name>"],
    "examples": [
      { "scenario": "Kill all Python processes that are stuck", "commandLine": "pkill python", "expectedOutputOrEffect": "SIGTERM is sent to every process whose name matches 'python'", "notes": "Use pkill -9 for a forceful kill if SIGTERM is ignored." },
      { "scenario": "Find the PID of nginx without scrolling through ps aux", "commandLine": "pgrep -l nginx", "expectedOutputOrEffect": "1234 nginx\n1235 nginx:worker", "notes": "-l shows the process name alongside the PID." }
    ],
    "flags": [
      { "flag": "-l", "meaning": "List the process name alongside the PID" },
      { "flag": "-9", "meaning": "(pkill) Send SIGKILL — force kill, cannot be ignored" }
    ],
    "relatedCommands": ["ps", "kill", "top_htop"]
  },

  {
    "id": "uptime",
    "command": { "windows": "systeminfo | findstr 'Boot Time'", "mac": "uptime", "linux": "uptime" },
    "title": "Show system uptime and load average",
    "descriptionShort": "See how long the system has been running and its current load.",
    "descriptionLong": "`uptime` prints the current time, how long the system has been up, the number of logged-in users, and the 1/5/15-minute CPU load averages. Load averages above the number of CPU cores indicate the system is overloaded.",
    "searchKeywords": ["uptime", "system uptime", "load average", "server uptime", "how long running"],
    "intentKeywords": ["check how long the server has been running", "see the cpu load average"],
    "category": "System & Processes", "subcategory": "System information",
    "variants": ["uptime", "uptime -p (human-readable on Linux)"],
    "examples": [
      { "scenario": "Quick sanity check that a server rebooted (or didn't)", "commandLine": "uptime", "expectedOutputOrEffect": "14:32:01 up 3 days, 4:12, 2 users, load average: 0.42, 0.38, 0.31", "notes": "Load avg > number of CPU cores means the system is under pressure." }
    ],
    "flags": [{ "flag": "-p", "meaning": "Print uptime in a pretty human-readable format (Linux only)" }],
    "relatedCommands": ["top_htop", "free", "df"]
  },

  {
    "id": "whoami_hostname",
    "command": { "windows": "whoami / hostname", "mac": "whoami / hostname", "linux": "whoami / hostname" },
    "title": "Show current user and machine name",
    "descriptionShort": "Print the user you're running as and the name of the current host.",
    "descriptionLong": "`whoami` prints the effective username of the current session — useful to confirm you're root or a specific service account before running dangerous commands. `hostname` prints the machine's network name.",
    "searchKeywords": ["whoami", "hostname", "current user", "who am i", "machine name", "server name"],
    "intentKeywords": ["check which user i am logged in as", "find the hostname of this machine"],
    "category": "System & Processes", "subcategory": "System information",
    "variants": ["whoami", "hostname", "hostname -I (show all IPs on Linux)"],
    "examples": [
      { "scenario": "Confirm you are NOT running as root before a destructive command", "commandLine": "whoami", "expectedOutputOrEffect": "ramesh", "notes": "If output is 'root', be extra careful." },
      { "scenario": "Find the IP addresses assigned to this server", "commandLine": "hostname -I", "expectedOutputOrEffect": "10.0.1.5 172.17.0.1", "notes": "Useful when you've just SSH'd into a new machine." }
    ],
    "flags": [{ "flag": "-I", "meaning": "(hostname, Linux) Print all assigned IP addresses" }],
    "relatedCommands": ["id_groups", "uname", "ip_addr"]
  },

  // ─── Networking — missing ──────────────────────────────────────────
  {
    "id": "netstat",
    "command": { "windows": "netstat -ano", "mac": "netstat -tulpn", "linux": "ss -tulpn / netstat -tulpn" },
    "title": "Show active network connections and listening ports",
    "descriptionShort": "List all open ports and established connections on the machine.",
    "descriptionLong": "`netstat -tulpn` shows all TCP (-t) and UDP (-u) ports that are listening (-l), with the process name (-p) and numeric addresses (-n). On modern Linux systems `ss` (already covered) is preferred, but netstat is still widely available and works identically on Mac and older Linux.",
    "searchKeywords": ["netstat", "open ports", "listening ports", "active connections", "netstat -tulpn"],
    "intentKeywords": ["see all open ports on this machine", "find what port a service is listening on"],
    "category": "Networking", "subcategory": "Networking",
    "variants": ["netstat -tulpn", "netstat -ano (Windows)", "netstat -an | grep LISTEN"],
    "examples": [
      { "scenario": "Find all ports currently listening for incoming connections", "commandLine": "netstat -tulpn", "expectedOutputOrEffect": "Lists proto, local address:port, state, and process for each listening socket", "notes": "On modern Linux, ss -tulpn is faster and more feature-rich but identical output." }
    ],
    "flags": [
      { "flag": "-t", "meaning": "Show TCP sockets" },
      { "flag": "-u", "meaning": "Show UDP sockets" },
      { "flag": "-l", "meaning": "Show only listening sockets" },
      { "flag": "-p", "meaning": "Show the process name/PID owning each socket" },
      { "flag": "-n", "meaning": "Show numeric addresses instead of resolving hostnames" }
    ],
    "relatedCommands": ["ss", "lsof", "nc"]
  },

  {
    "id": "nslookup",
    "command": { "windows": "nslookup", "mac": "nslookup", "linux": "nslookup" },
    "title": "Query DNS interactively",
    "descriptionShort": "Look up DNS records for a hostname or IP address.",
    "descriptionLong": "`nslookup` is available on all platforms (Linux, Mac, Windows) and is the most portable DNS lookup tool. It can query a specific DNS server by passing its address as a second argument. For more detailed output on Linux/Mac, prefer `dig`.",
    "searchKeywords": ["nslookup", "dns lookup", "resolve hostname", "reverse dns", "dns query"],
    "intentKeywords": ["look up what ip a domain resolves to", "cross platform dns lookup"],
    "category": "Networking", "subcategory": "Networking",
    "variants": ["nslookup <domain>", "nslookup <domain> 8.8.8.8"],
    "examples": [
      { "scenario": "Check DNS resolution from a Windows machine", "commandLine": "nslookup api.example.com", "expectedOutputOrEffect": "Server: <your DNS>\nAddress: 10.0.0.1\nName: api.example.com\nAddress: 52.20.1.4", "notes": "Works identically on Windows, Mac, and Linux — use when dig is unavailable." }
    ],
    "flags": [],
    "relatedCommands": ["dig", "ping", "curl"]
  },

  // ─── SSH — missing ─────────────────────────────────────────────────
  {
    "id": "ssh_add",
    "command": { "windows": "ssh-add", "mac": "ssh-add", "linux": "ssh-add" },
    "title": "Add a private key to the SSH agent",
    "descriptionShort": "Load a private key into the running ssh-agent so you don't re-enter its passphrase.",
    "descriptionLong": "`ssh-add` registers a private key with the in-memory `ssh-agent`. Once added, SSH connections and git operations use the cached key automatically without prompting for the passphrase again. On macOS, add `-K` (older) or `--apple-use-keychain` (Ventura+) to persist across reboots.",
    "searchKeywords": ["ssh-add", "ssh agent", "add key to agent", "passphrase once", "ssh-add ~/.ssh/id_rsa"],
    "intentKeywords": ["add my ssh key so i stop being asked for a passphrase", "load key into ssh agent"],
    "category": "Networking", "subcategory": "SSH and remote access",
    "variants": ["ssh-add ~/.ssh/id_rsa", "ssh-add ~/.ssh/id_ed25519", "ssh-add -l (list loaded keys)"],
    "examples": [
      { "scenario": "Add your key once at the start of a session", "commandLine": "ssh-add ~/.ssh/id_ed25519", "expectedOutputOrEffect": "Identity added: /home/ramesh/.ssh/id_ed25519", "notes": "Run ssh-add -l to confirm which keys are loaded. Keys are cleared when the agent or session ends." }
    ],
    "flags": [
      { "flag": "-l", "meaning": "List all identities currently held by the agent" },
      { "flag": "-D", "meaning": "Delete all identities from the agent" }
    ],
    "relatedCommands": ["ssh_keygen", "ssh", "ssh_copy_id"]
  },

  // ─── Nginx ─────────────────────────────────────────────────────────
  {
    "id": "nginx_test",
    "command": { "windows": "nginx -t", "mac": "nginx -t", "linux": "nginx -t" },
    "title": "Test Nginx configuration",
    "descriptionShort": "Validate nginx.conf syntax before applying changes.",
    "descriptionLong": "`nginx -t` parses the nginx configuration files and reports any syntax errors without actually restarting the server. Always run this before reloading or restarting nginx to avoid taking the server down with a bad config.",
    "searchKeywords": ["nginx -t", "nginx test config", "validate nginx", "nginx syntax check"],
    "intentKeywords": ["check nginx config before reloading", "validate my nginx configuration file"],
    "category": "Nginx", "subcategory": "Nginx management",
    "variants": ["nginx -t", "nginx -T (also print full resolved config)"],
    "examples": [
      { "scenario": "Confirm a config change is valid before reloading nginx", "commandLine": "nginx -t && systemctl reload nginx", "expectedOutputOrEffect": "nginx: the configuration file /etc/nginx/nginx.conf syntax is ok\nnginx: configuration file test is successful\nReloads nginx only if the test passes.", "notes": "Use nginx -T (capital T) to also print the entire merged config." }
    ],
    "flags": [
      { "flag": "-t", "meaning": "Test configuration syntax" },
      { "flag": "-T", "meaning": "Test and dump the full resolved configuration" }
    ],
    "relatedCommands": ["systemctl", "nginx_logs"]
  },

  {
    "id": "nginx_logs",
    "command": { "windows": "type C:\\nginx\\logs\\access.log", "mac": "tail -f /var/log/nginx/access.log", "linux": "tail -f /var/log/nginx/access.log" },
    "title": "Follow Nginx access and error logs",
    "descriptionShort": "Watch nginx access or error logs in real time.",
    "descriptionLong": "Nginx writes two main log files: access.log (every HTTP request) and error.log (warnings, errors, and crashes). Tailing these live is the fastest way to debug 404s, 502s, upstream timeouts, and permission errors.",
    "searchKeywords": ["nginx logs", "nginx access log", "nginx error log", "tail nginx log", "debug nginx"],
    "intentKeywords": ["watch nginx live requests", "see nginx errors in real time", "debug a 502 bad gateway"],
    "category": "Nginx", "subcategory": "Nginx management",
    "variants": [
      "tail -f /var/log/nginx/access.log",
      "tail -f /var/log/nginx/error.log",
      "tail -f /var/log/nginx/access.log | grep ' 5[0-9][0-9] '"
    ],
    "examples": [
      { "scenario": "Watch only 5xx errors in the nginx access log live", "commandLine": "tail -f /var/log/nginx/access.log | grep ' 5[0-9][0-9] '", "expectedOutputOrEffect": "Streams only lines with HTTP 500/502/503/504 etc. as they occur", "notes": "Error log is usually more useful for diagnosing upstream or config problems." }
    ],
    "flags": [],
    "relatedCommands": ["nginx_test", "systemctl", "journalctl"]
  },

  {
    "id": "nginx_reload",
    "command": { "windows": "nginx -s reload", "mac": "nginx -s reload", "linux": "systemctl reload nginx" },
    "title": "Reload or restart Nginx",
    "descriptionShort": "Apply config changes without downtime (reload) or fully restart the service.",
    "descriptionLong": "`systemctl reload nginx` sends SIGHUP which makes nginx re-read config and gracefully hand off connections — zero downtime. `systemctl restart nginx` fully stops and starts (brief downtime). Always run `nginx -t` before either.",
    "searchKeywords": ["nginx reload", "restart nginx", "nginx -s reload", "nginx no downtime reload"],
    "intentKeywords": ["reload nginx config without downtime", "restart nginx after a config change"],
    "category": "Nginx", "subcategory": "Nginx management",
    "variants": ["systemctl reload nginx", "systemctl restart nginx", "nginx -s reload"],
    "examples": [
      { "scenario": "Deploy a new nginx config with zero downtime", "commandLine": "nginx -t && systemctl reload nginx", "expectedOutputOrEffect": "Config validated, then nginx gracefully reloads with the new config — no dropped connections", "notes": "Prefer reload over restart in production to avoid dropping in-flight requests." }
    ],
    "flags": [],
    "relatedCommands": ["nginx_test", "systemctl", "nginx_logs"]
  },

  // ─── Databases — PostgreSQL ────────────────────────────────────────
  {
    "id": "psql_connect",
    "command": { "windows": "psql -U postgres", "mac": "psql -U postgres", "linux": "psql -U postgres" },
    "title": "Connect to PostgreSQL with psql",
    "descriptionShort": "Open an interactive PostgreSQL shell.",
    "descriptionLong": "`psql` is the official PostgreSQL command-line client. Once connected you get an interactive prompt where you can run SQL and backslash meta-commands. `-U` sets the user, `-h` the host, `-d` the database, `-p` the port.",
    "searchKeywords": ["psql", "postgresql cli", "connect to postgres", "psql -U postgres", "postgres shell"],
    "intentKeywords": ["open a postgres shell", "connect to a postgresql database"],
    "category": "Databases", "subcategory": "PostgreSQL",
    "variants": [
      "psql -U postgres",
      "psql -U <user> -d <database> -h <host>",
      "psql -U postgres -d mydb"
    ],
    "examples": [
      { "scenario": "Connect to a local postgres instance as the postgres superuser", "commandLine": "psql -U postgres", "expectedOutputOrEffect": "Opens the psql prompt: postgres=#", "notes": "On Linux you may need: sudo -u postgres psql" }
    ],
    "flags": [
      { "flag": "-U <user>", "meaning": "PostgreSQL username to connect as" },
      { "flag": "-d <db>", "meaning": "Database to connect to" },
      { "flag": "-h <host>", "meaning": "Host (default: localhost)" },
      { "flag": "-p <port>", "meaning": "Port (default: 5432)" }
    ],
    "relatedCommands": ["psql_commands", "kubectl_port_forward", "ssh_tunnel_local"]
  },

  {
    "id": "psql_commands",
    "command": { "windows": "\\l  \\c  \\dt  \\d", "mac": "\\l  \\c  \\dt  \\d", "linux": "\\l  \\c  \\dt  \\d" },
    "title": "Common psql meta-commands",
    "descriptionShort": "Navigate databases and tables inside the psql shell.",
    "descriptionLong": "psql has backslash meta-commands that aren't SQL — they're psql shortcuts. The most essential: `\\l` lists databases, `\\c <db>` connects to one, `\\dt` lists tables, `\\d <table>` describes a table's columns, `\\q` quits.",
    "searchKeywords": ["psql commands", "psql backslash", "list databases postgres", "list tables postgres", "\\l \\c \\dt \\d \\q"],
    "intentKeywords": ["list all databases in postgres", "list tables in postgres", "describe a table in postgres"],
    "category": "Databases", "subcategory": "PostgreSQL",
    "variants": ["\\l", "\\c <database>", "\\dt", "\\dt <schema>.*", "\\d <table>", "\\dn (list schemas)", "\\q"],
    "examples": [
      { "scenario": "Switch to a database and list its tables", "commandLine": "\\c myapp\n\\dt", "expectedOutputOrEffect": "Connected to myapp database, then lists all tables in the public schema", "notes": "\\dt+ also shows table sizes." },
      { "scenario": "Inspect the columns and indexes of a specific table", "commandLine": "\\d users", "expectedOutputOrEffect": "Shows column names, types, nullable, defaults, and any indexes on the users table", "notes": "\\d+ includes storage, comments, and statistics." }
    ],
    "flags": [],
    "relatedCommands": ["psql_connect"]
  },

  {
    "id": "psql_query",
    "command": { "windows": "SELECT / INSERT / UPDATE / DELETE", "mac": "SELECT / INSERT / UPDATE / DELETE", "linux": "SELECT / INSERT / UPDATE / DELETE" },
    "title": "Run SQL queries in psql",
    "descriptionShort": "Execute SELECT, INSERT, UPDATE, DELETE, and other SQL inside psql.",
    "descriptionLong": "Standard SQL works directly in the psql shell. Every statement must end with a semicolon. Use `\\e` to open your $EDITOR for multi-line queries. Run a SQL file with `\\i file.sql` or from the shell with `psql -U postgres -d mydb -f file.sql`.",
    "searchKeywords": ["psql select", "sql query postgres", "insert postgres", "update postgres", "psql run sql file"],
    "intentKeywords": ["run a sql query in postgres", "query a postgres table", "execute a sql file in postgres"],
    "category": "Databases", "subcategory": "PostgreSQL",
    "variants": [
      "SELECT * FROM users LIMIT 10;",
      "SELECT COUNT(*) FROM orders WHERE status = 'pending';",
      "\\i /path/to/migration.sql",
      "psql -U postgres -d mydb -c \"SELECT COUNT(*) FROM events;\""
    ],
    "examples": [
      { "scenario": "Count rows in a table from the command line without entering the shell", "commandLine": "psql -U postgres -d myapp -c \"SELECT COUNT(*) FROM events WHERE created_at > NOW() - INTERVAL '1 day';\"", "expectedOutputOrEffect": "Returns the count of events in the last 24 hours", "notes": "-c lets you run a one-off query without entering the interactive shell." }
    ],
    "flags": [{ "flag": "-c '<sql>'", "meaning": "Run a single SQL command non-interactively" }, { "flag": "-f <file>", "meaning": "Execute a SQL file" }],
    "relatedCommands": ["psql_connect", "psql_commands"]
  },

  // ─── Databases — MySQL ────────────────────────────────────────────
  {
    "id": "mysql_connect",
    "command": { "windows": "mysql -u root -p", "mac": "mysql -u root -p", "linux": "mysql -u root -p" },
    "title": "Connect to MySQL with the CLI",
    "descriptionShort": "Open an interactive MySQL shell as a specified user.",
    "descriptionLong": "`mysql -u root -p` connects to a local MySQL server as root, prompting for the password. Add `-h <host>` for remote connections, `-D <database>` to connect straight to a database, and `-e '<sql>'` to run a one-off query non-interactively.",
    "searchKeywords": ["mysql", "mysql cli", "connect to mysql", "mysql -u root -p", "mysql shell"],
    "intentKeywords": ["open a mysql shell", "connect to a mysql database"],
    "category": "Databases", "subcategory": "MySQL",
    "variants": [
      "mysql -u root -p",
      "mysql -u <user> -p -h <host> -D <database>",
      "mysql -u root -p mydb -e 'SELECT COUNT(*) FROM orders;'"
    ],
    "examples": [
      { "scenario": "Connect to a remote MySQL instance and select a database immediately", "commandLine": "mysql -u app_user -p -h db.internal -D myapp", "expectedOutputOrEffect": "Prompts for password, then opens the mysql prompt already in the myapp database", "notes": "Avoid -p<password> (no space) in scripts — use a .my.cnf credentials file instead." }
    ],
    "flags": [
      { "flag": "-u <user>", "meaning": "MySQL username" },
      { "flag": "-p", "meaning": "Prompt for password" },
      { "flag": "-h <host>", "meaning": "Host (default: localhost)" },
      { "flag": "-D <db>", "meaning": "Database to use on connect" },
      { "flag": "-e '<sql>'", "meaning": "Execute a one-off SQL query and exit" }
    ],
    "relatedCommands": ["mysql_commands"]
  },

  {
    "id": "mysql_commands",
    "command": { "windows": "SHOW DATABASES; USE db; SHOW TABLES;", "mac": "SHOW DATABASES; USE db; SHOW TABLES;", "linux": "SHOW DATABASES; USE db; SHOW TABLES;" },
    "title": "Common MySQL shell commands",
    "descriptionShort": "Navigate databases and tables inside the MySQL shell.",
    "descriptionLong": "Key commands inside the MySQL prompt: `SHOW DATABASES;` lists all databases, `USE <db>;` switches to one, `SHOW TABLES;` lists tables in the current database, `DESCRIBE <table>;` shows column definitions, `EXIT` or `\\q` quits.",
    "searchKeywords": ["mysql show databases", "mysql list tables", "mysql use database", "mysql describe table", "show tables mysql"],
    "intentKeywords": ["list all databases in mysql", "list tables in mysql database", "describe a mysql table"],
    "category": "Databases", "subcategory": "MySQL",
    "variants": [
      "SHOW DATABASES;",
      "USE <database>;",
      "SHOW TABLES;",
      "DESCRIBE <table>;",
      "SHOW CREATE TABLE <table>\\G"
    ],
    "examples": [
      { "scenario": "Switch to a database and check its tables", "commandLine": "USE myapp;\nSHOW TABLES;", "expectedOutputOrEffect": "Sets the active database to myapp, then lists all tables in it", "notes": "All MySQL keywords are case-insensitive, but convention is UPPER CASE for SQL and lowercase for identifiers." },
      { "scenario": "Inspect a table structure", "commandLine": "DESCRIBE users;", "expectedOutputOrEffect": "Shows Field, Type, Null, Key, Default, Extra for each column in the users table", "notes": "SHOW CREATE TABLE users\\G shows the full CREATE TABLE statement." }
    ],
    "flags": [],
    "relatedCommands": ["mysql_connect"]
  },

  // ─── Windows CMD ────────────────────────────────────────────────────
  {
    "id": "windows_cmd_basics",
    "command": { "windows": "dir / cd / mkdir / rmdir / copy / move / del", "mac": "N/A (use bash equivalents)", "linux": "N/A (use bash equivalents)" },
    "title": "Windows CMD file management",
    "descriptionShort": "Core file and directory commands for the Windows Command Prompt.",
    "descriptionLong": "The Windows Command Prompt (cmd.exe) uses its own command set. Key equivalents: `dir` = ls, `mkdir` = mkdir, `rmdir /S /Q` = rm -rf, `copy` = cp, `move` = mv, `del` = rm, `type` = cat, `cls` = clear.",
    "searchKeywords": ["cmd", "windows command prompt", "dir", "mkdir cmd", "del cmd", "rmdir", "cmd commands"],
    "intentKeywords": ["list files in windows cmd", "delete a file in cmd", "copy files in windows"],
    "category": "Windows", "subcategory": "Windows CMD",
    "variants": [
      "dir",
      "dir /A (show hidden)",
      "mkdir <name>",
      "rmdir /S /Q <dir>",
      "copy <src> <dest>",
      "move <src> <dest>",
      "del <file>",
      "type <file>"
    ],
    "examples": [
      { "scenario": "List all files including hidden ones", "commandLine": "dir /A", "expectedOutputOrEffect": "Lists all files and directories including hidden and system files", "notes": "Use dir /B for bare file names only (equivalent to ls without details)." },
      { "scenario": "Delete a directory and all its contents", "commandLine": "rmdir /S /Q old_build", "expectedOutputOrEffect": "Recursively removes old_build and everything inside without prompting", "notes": "/S = recursive, /Q = quiet (no confirmation prompt)." }
    ],
    "flags": [
      { "flag": "/A", "meaning": "(dir) Show all files including hidden" },
      { "flag": "/S /Q", "meaning": "(rmdir) Recursive and quiet (no prompt)" }
    ],
    "relatedCommands": ["windows_cmd_processes", "windows_cmd_network"]
  },

  {
    "id": "windows_cmd_processes",
    "command": { "windows": "tasklist / taskkill", "mac": "N/A (use ps / kill)", "linux": "N/A (use ps / kill)" },
    "title": "List and kill processes in Windows CMD",
    "descriptionShort": "See running processes and forcefully terminate one by PID or name.",
    "descriptionLong": "`tasklist` is the Windows equivalent of `ps aux` — it lists every running process with its PID. `taskkill /PID <pid> /F` forcefully terminates a process; `/IM <name>` targets by image (exe) name instead of PID.",
    "searchKeywords": ["tasklist", "taskkill", "kill process windows", "list processes windows", "taskkill /PID /F"],
    "intentKeywords": ["list all running processes on windows", "kill a process on windows"],
    "category": "Windows", "subcategory": "Windows CMD",
    "variants": [
      "tasklist",
      "tasklist | findstr <name>",
      "taskkill /PID <pid> /F",
      "taskkill /IM chrome.exe /F"
    ],
    "examples": [
      { "scenario": "Find the PID of a stuck node process then kill it", "commandLine": "tasklist | findstr node\ntaskkill /PID 4321 /F", "expectedOutputOrEffect": "First command shows node.exe PID; second forcefully terminates it", "notes": "/F forces termination; without it the process may ignore the request." }
    ],
    "flags": [
      { "flag": "/PID <pid>", "meaning": "Target by process ID" },
      { "flag": "/IM <name>", "meaning": "Target by image (executable) name" },
      { "flag": "/F", "meaning": "Force termination" }
    ],
    "relatedCommands": ["windows_cmd_basics", "windows_cmd_network"]
  },

  {
    "id": "windows_cmd_network",
    "command": { "windows": "ipconfig / ping / tracert", "mac": "N/A (use ip addr / ping / traceroute)", "linux": "N/A (use ip addr / ping / traceroute)" },
    "title": "Windows CMD network commands",
    "descriptionShort": "Check IP configuration, test connectivity, and trace network paths on Windows.",
    "descriptionLong": "`ipconfig` shows all network interfaces and their IP addresses. `ipconfig /all` includes MAC addresses and DNS info. `ping` and `tracert` work the same as on Linux (just named differently: tracert vs traceroute).",
    "searchKeywords": ["ipconfig", "ipconfig /all", "tracert", "windows network", "ping windows", "show ip address windows"],
    "intentKeywords": ["find my ip address on windows", "trace network path on windows"],
    "category": "Windows", "subcategory": "Windows CMD",
    "variants": [
      "ipconfig",
      "ipconfig /all",
      "ping google.com",
      "tracert google.com",
      "netstat -ano"
    ],
    "examples": [
      { "scenario": "Find your machine's IP address and DNS server on Windows", "commandLine": "ipconfig /all", "expectedOutputOrEffect": "Shows each adapter with IPv4/IPv6 addresses, subnet mask, default gateway, and DNS servers", "notes": "Look for the 'Ethernet adapter' or 'Wi-Fi adapter' section matching your connection." }
    ],
    "flags": [{ "flag": "/all", "meaning": "(ipconfig) Show all adapter details including MAC and DNS" }],
    "relatedCommands": ["windows_cmd_basics", "windows_cmd_processes"]
  },

  // ─── PowerShell ──────────────────────────────────────────────────────
  {
    "id": "powershell_basics",
    "command": { "windows": "Get-ChildItem / Get-Content / Set-Location / Copy-Item / Remove-Item", "mac": "N/A (use bash)", "linux": "N/A (use bash)" },
    "title": "PowerShell file management",
    "descriptionShort": "Navigate and manage files using PowerShell cmdlets.",
    "descriptionLong": "PowerShell cmdlets follow a Verb-Noun pattern. Key file cmdlets: `Get-ChildItem` (ls/dir), `Get-Content` (cat), `Set-Location` (cd), `Copy-Item` (cp), `Move-Item` (mv), `Remove-Item` (rm), `New-Item` (touch/mkdir). All have short aliases: gci, gc, sl, cp, mv, rm, ni.",
    "searchKeywords": ["powershell", "Get-ChildItem", "Get-Content", "Set-Location", "powershell file commands", "ps1"],
    "intentKeywords": ["list files in powershell", "read a file in powershell", "navigate in powershell"],
    "category": "Windows", "subcategory": "PowerShell",
    "variants": [
      "Get-ChildItem (alias: ls, dir, gci)",
      "Get-Content <file> (alias: cat, gc)",
      "Set-Location <path> (alias: cd, sl)",
      "Copy-Item <src> <dest>",
      "Remove-Item -Recurse -Force <dir>"
    ],
    "examples": [
      { "scenario": "List all .log files recursively in the current directory", "commandLine": "Get-ChildItem -Recurse -Filter *.log", "expectedOutputOrEffect": "Lists all .log files in the current directory tree with size and timestamp", "notes": "Pipe to | Select-Object Name, Length to see just names and sizes." },
      { "scenario": "Read and display a file", "commandLine": "Get-Content app.log", "expectedOutputOrEffect": "Prints the contents of app.log to the terminal — same as Linux cat", "notes": "Get-Content -Tail 20 is equivalent to tail -n 20." }
    ],
    "flags": [
      { "flag": "-Recurse", "meaning": "Process subdirectories recursively" },
      { "flag": "-Filter <pattern>", "meaning": "Filter by filename pattern (faster than Where-Object)" },
      { "flag": "-Force", "meaning": "Include hidden/system items or override protection" }
    ],
    "relatedCommands": ["powershell_process", "powershell_network"]
  },

  {
    "id": "powershell_process",
    "command": { "windows": "Get-Process / Stop-Process / Get-Service / Start-Service", "mac": "N/A", "linux": "N/A" },
    "title": "PowerShell process and service management",
    "descriptionShort": "List, stop, or start processes and Windows services with PowerShell.",
    "descriptionLong": "`Get-Process` lists running processes (like Task Manager / ps aux). `Stop-Process` kills one by name or ID. `Get-Service` lists Windows services, and `Start-Service` / `Stop-Service` / `Restart-Service` manage them.",
    "searchKeywords": ["Get-Process", "Stop-Process", "Get-Service", "powershell kill process", "powershell service"],
    "intentKeywords": ["list processes in powershell", "kill a process in powershell", "restart a windows service in powershell"],
    "category": "Windows", "subcategory": "PowerShell",
    "variants": [
      "Get-Process",
      "Get-Process chrome | Stop-Process",
      "Get-Service",
      "Restart-Service nginx"
    ],
    "examples": [
      { "scenario": "Kill all chrome processes", "commandLine": "Get-Process chrome | Stop-Process", "expectedOutputOrEffect": "All processes with the name 'chrome' are terminated", "notes": "Add -Force if processes don't terminate gracefully." },
      { "scenario": "Restart a Windows service", "commandLine": "Restart-Service -Name 'W3SVC'", "expectedOutputOrEffect": "Stops and starts the IIS service (W3SVC)", "notes": "Run PowerShell as Administrator to manage services." }
    ],
    "flags": [],
    "relatedCommands": ["powershell_basics", "powershell_network"]
  },

  {
    "id": "powershell_network",
    "command": { "windows": "Test-NetConnection / Invoke-WebRequest / Resolve-DnsName", "mac": "N/A", "linux": "N/A" },
    "title": "PowerShell network commands",
    "descriptionShort": "Test connectivity, download files, and look up DNS with PowerShell.",
    "descriptionLong": "`Test-NetConnection` is the PowerShell equivalent of ping + port scan. `Invoke-WebRequest` downloads URLs (like curl/wget). `Resolve-DnsName` is the PowerShell equivalent of dig/nslookup.",
    "searchKeywords": ["Test-NetConnection", "Invoke-WebRequest", "Resolve-DnsName", "powershell ping", "powershell curl", "powershell dns"],
    "intentKeywords": ["test if a port is open in powershell", "download a file in powershell", "lookup dns in powershell"],
    "category": "Windows", "subcategory": "PowerShell",
    "variants": [
      "Test-NetConnection google.com",
      "Test-NetConnection google.com -Port 443",
      "Invoke-WebRequest https://example.com -OutFile file.html",
      "Resolve-DnsName google.com"
    ],
    "examples": [
      { "scenario": "Check if port 5432 is reachable on a remote database server", "commandLine": "Test-NetConnection db.internal -Port 5432", "expectedOutputOrEffect": "TcpTestSucceeded: True (or False)", "notes": "Equivalent to nc -zv db.internal 5432 on Linux/Mac." },
      { "scenario": "Download a file from a URL", "commandLine": "Invoke-WebRequest https://example.com/setup.exe -OutFile setup.exe", "expectedOutputOrEffect": "Downloads setup.exe to the current directory", "notes": "Alias: iwr or curl (yes, PowerShell aliased curl to Invoke-WebRequest)." }
    ],
    "flags": [{ "flag": "-Port <N>", "meaning": "(Test-NetConnection) Test TCP connectivity on a specific port" }, { "flag": "-OutFile <file>", "meaning": "(Invoke-WebRequest) Save response body to a file" }],
    "relatedCommands": ["powershell_basics", "powershell_process"]
  },

  // ─── Terminal Shortcuts ─────────────────────────────────────────────
  {
    "id": "terminal_shortcuts",
    "command": { "windows": "Various (see description)", "mac": "Ctrl+C / Ctrl+Z / Ctrl+R / Ctrl+A / Ctrl+E / Ctrl+L", "linux": "Ctrl+C / Ctrl+Z / Ctrl+R / Ctrl+A / Ctrl+E / Ctrl+L" },
    "title": "Essential terminal keyboard shortcuts",
    "descriptionShort": "Speed up terminal work with these universal readline keyboard shortcuts.",
    "descriptionLong": "These readline shortcuts work in bash, zsh, and most terminal programs on Linux and Mac. Ctrl+C stops the running process, Ctrl+Z suspends it to background, Ctrl+R opens reverse history search, Ctrl+A/E jump to line start/end, Ctrl+L clears the screen.",
    "searchKeywords": ["terminal shortcuts", "ctrl c", "ctrl z", "ctrl r", "ctrl a ctrl e", "clear screen ctrl l", "readline shortcuts"],
    "intentKeywords": ["stop a running command", "search command history", "go to start of line in terminal"],
    "category": "Terminal Shortcuts", "subcategory": "Keyboard shortcuts",
    "variants": [
      "Ctrl+C  — interrupt / stop current process",
      "Ctrl+Z  — suspend to background (resume with fg)",
      "Ctrl+R  — reverse history search (type to filter)",
      "Ctrl+A  — jump to start of line",
      "Ctrl+E  — jump to end of line",
      "Ctrl+L  — clear the screen (keeps history)",
      "Ctrl+U  — delete from cursor to start of line",
      "Ctrl+K  — delete from cursor to end of line",
      "Ctrl+W  — delete previous word",
      "!!      — repeat the last command",
      "!<N>    — run command number N from history",
      "Alt+.   — insert last argument of previous command"
    ],
    "examples": [
      { "scenario": "Quickly re-run the previous command with sudo", "commandLine": "sudo !!", "expectedOutputOrEffect": "Repeats the last command prefixed with sudo", "notes": "!! expands to the exact previous command before execution." },
      { "scenario": "Search for a previously run kubectl command", "commandLine": "Ctrl+R, then type 'kubectl'", "expectedOutputOrEffect": "Reverse-searches history and shows the most recent matching command", "notes": "Press Ctrl+R again to cycle to older matches. Enter to run, Esc to edit first." }
    ],
    "flags": [],
    "relatedCommands": ["history", "jobs_fg", "screen", "tmux"]
  },

  {
    "id": "terminal_history_tricks",
    "command": { "windows": "F7 (cmd history popup)", "mac": "history / fc / !!", "linux": "history / fc / !!" },
    "title": "Command history tricks",
    "descriptionShort": "Navigate, search, and reuse command history efficiently.",
    "descriptionLong": "`history` shows all past commands with line numbers. `!<N>` re-runs command number N. `!!` re-runs the last command. `history | grep <keyword>` finds past commands. `fc` opens the last command in your editor for modification then runs it.",
    "searchKeywords": ["history", "command history", "!!", "history grep", "fc", "rerun command"],
    "intentKeywords": ["find a command i ran earlier", "repeat a previous command by number", "edit and rerun last command"],
    "category": "Terminal Shortcuts", "subcategory": "Keyboard shortcuts",
    "variants": ["history", "history | grep <keyword>", "!<N>", "!!", "fc"],
    "examples": [
      { "scenario": "Find a long docker command you ran 2 hours ago", "commandLine": "history | grep 'docker run'", "expectedOutputOrEffect": "Lists all past commands containing 'docker run' with their history line numbers", "notes": "Use !<N> to re-run the one you want: e.g. !342" }
    ],
    "flags": [],
    "relatedCommands": ["terminal_shortcuts", "alias"]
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

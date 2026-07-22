import { readFileSync, writeFileSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const dataFile = resolve(__dirname, '../public/commands.json');
const existing = JSON.parse(readFileSync(dataFile, 'utf8'));

const nginx = [
  // ── Install & Version ────────────────────────────────────────
  {
    id: 'nginx_install',
    category: 'nginx',
    subcategory: 'Install & Version',
    title: 'Install Nginx',
    command: { linux: 'sudo apt install nginx', mac: 'brew install nginx' },
    descriptionShort: 'Install Nginx web server',
    descriptionLong: 'Installs Nginx using the system package manager. On Ubuntu/Debian use apt; on macOS use Homebrew.',
    searchKeywords: ['nginx','install','apt','brew','web server'],
    intentKeywords: ['install nginx','setup nginx','get nginx'],
    flags: [],
    examples: [
      { platform:'linux', cmd:'sudo apt update && sudo apt install nginx', note:'Update package list then install' },
      { platform:'mac',   cmd:'brew install nginx',                         note:'Install via Homebrew' }
    ],
    relatedCommands: ['nginx_start','nginx_test','nginx_version']
  },
  {
    id: 'nginx_version',
    category: 'nginx',
    subcategory: 'Install & Version',
    title: 'Show Nginx version',
    command: { linux: 'nginx -v', mac: 'nginx -v' },
    descriptionShort: 'Print Nginx version',
    descriptionLong: 'Shows the current Nginx version. Use -V (uppercase) to also show compiled-in modules and flags.',
    searchKeywords: ['nginx','version','v'],
    intentKeywords: ['nginx version','check nginx version'],
    flags: [
      { flag:'-v', description:'Print version only' },
      { flag:'-V', description:'Print version + build config & modules' }
    ],
    examples: [
      { platform:'linux', cmd:'nginx -V', note:'Show version and all compile-time options' }
    ],
    relatedCommands: ['nginx_install','nginx_test']
  },

  // ── Service Control ──────────────────────────────────────────
  {
    id: 'nginx_start',
    category: 'nginx',
    subcategory: 'Service Control',
    title: 'Start Nginx service',
    command: { linux: 'sudo systemctl start nginx', mac: 'sudo nginx' },
    descriptionShort: 'Start the Nginx web server',
    descriptionLong: 'Starts the Nginx service. On Linux with systemd use systemctl; on macOS run the nginx binary directly.',
    searchKeywords: ['nginx','start','systemctl'],
    intentKeywords: ['start nginx','run nginx','launch nginx'],
    flags: [],
    examples: [
      { platform:'linux', cmd:'sudo systemctl start nginx',  note:'Start via systemd' },
      { platform:'mac',   cmd:'sudo nginx',                  note:'Start directly (Homebrew)' }
    ],
    relatedCommands: ['nginx_stop','nginx_reload','nginx_status']
  },
  {
    id: 'nginx_stop',
    category: 'nginx',
    subcategory: 'Service Control',
    title: 'Stop Nginx service',
    command: { linux: 'sudo systemctl stop nginx', mac: 'sudo nginx -s stop' },
    descriptionShort: 'Stop Nginx immediately',
    descriptionLong: 'Stops the Nginx service. On Linux use systemctl; on macOS send the stop signal via nginx -s.',
    searchKeywords: ['nginx','stop','kill','shutdown'],
    intentKeywords: ['stop nginx','shutdown nginx'],
    flags: [],
    examples: [
      { platform:'linux', cmd:'sudo systemctl stop nginx', note:'Stop via systemd' },
      { platform:'mac',   cmd:'sudo nginx -s stop',        note:'Fast shutdown signal' }
    ],
    relatedCommands: ['nginx_start','nginx_reload']
  },
  {
    id: 'nginx_status',
    category: 'nginx',
    subcategory: 'Service Control',
    title: 'Check Nginx status',
    command: { linux: 'sudo systemctl status nginx', mac: 'ps aux | grep nginx' },
    descriptionShort: 'Check if Nginx is running',
    descriptionLong: 'Shows current status of the Nginx service including active processes and recent logs.',
    searchKeywords: ['nginx','status','running','check'],
    intentKeywords: ['nginx status','is nginx running'],
    flags: [],
    examples: [
      { platform:'linux', cmd:'sudo systemctl status nginx', note:'Systemd status with last logs' }
    ],
    relatedCommands: ['nginx_start','nginx_stop']
  },
  {
    id: 'nginx_enable',
    category: 'nginx',
    subcategory: 'Service Control',
    title: 'Enable Nginx on boot',
    command: { linux: 'sudo systemctl enable nginx', mac: 'brew services start nginx' },
    descriptionShort: 'Auto-start Nginx on system boot',
    descriptionLong: 'Configures Nginx to start automatically when the system boots.',
    searchKeywords: ['nginx','enable','boot','autostart','startup'],
    intentKeywords: ['enable nginx','nginx autostart','nginx on boot'],
    flags: [],
    examples: [
      { platform:'linux', cmd:'sudo systemctl enable --now nginx', note:'Enable and start immediately' }
    ],
    relatedCommands: ['nginx_disable','nginx_start']
  },
  {
    id: 'nginx_disable',
    category: 'nginx',
    subcategory: 'Service Control',
    title: 'Disable Nginx on boot',
    command: { linux: 'sudo systemctl disable nginx', mac: 'brew services stop nginx' },
    descriptionShort: 'Prevent Nginx from starting on boot',
    descriptionLong: 'Removes Nginx from the system startup sequence without stopping the currently running instance.',
    searchKeywords: ['nginx','disable','autostart','boot'],
    intentKeywords: ['disable nginx','remove nginx from startup'],
    flags: [],
    examples: [
      { platform:'linux', cmd:'sudo systemctl disable nginx', note:'Disable boot start' }
    ],
    relatedCommands: ['nginx_enable','nginx_stop']
  },
  {
    id: 'nginx_graceful_stop',
    category: 'nginx',
    subcategory: 'Service Control',
    title: 'Graceful Nginx stop',
    command: { linux: 'sudo nginx -s quit', mac: 'sudo nginx -s quit' },
    descriptionShort: 'Stop Nginx after finishing active connections',
    descriptionLong: 'Waits for current requests to complete before stopping Nginx, unlike "stop" which terminates immediately.',
    searchKeywords: ['nginx','quit','graceful','shutdown'],
    intentKeywords: ['graceful stop nginx','nginx quit'],
    flags: [],
    examples: [
      { platform:'linux', cmd:'sudo nginx -s quit', note:'Drain connections then stop' }
    ],
    relatedCommands: ['nginx_stop','nginx_reload']
  },

  // ── Configuration ────────────────────────────────────────────
  {
    id: 'nginx_config_path',
    category: 'nginx',
    subcategory: 'Configuration',
    title: 'Show Nginx config path',
    command: { linux: 'nginx -t 2>&1 | grep "configuration file"', mac: 'nginx -t 2>&1 | grep "configuration file"' },
    descriptionShort: 'Find the main nginx.conf location',
    descriptionLong: 'Runs a config test and extracts the path of the main configuration file currently in use.',
    searchKeywords: ['nginx','config','path','nginx.conf','location'],
    intentKeywords: ['find nginx config','where is nginx.conf'],
    flags: [],
    examples: [
      { platform:'linux', cmd:'sudo nginx -T | head -5', note:'Dump full parsed config with file paths' }
    ],
    relatedCommands: ['nginx_test','nginx_dump_config']
  },
  {
    id: 'nginx_dump_config',
    category: 'nginx',
    subcategory: 'Configuration',
    title: 'Dump full parsed Nginx config',
    command: { linux: 'sudo nginx -T', mac: 'sudo nginx -T' },
    descriptionShort: 'Print all nginx config files merged',
    descriptionLong: 'Outputs the complete parsed Nginx configuration, including all included files, useful for debugging.',
    searchKeywords: ['nginx','dump','print config','show config','-T'],
    intentKeywords: ['print nginx config','dump nginx config','show all nginx config'],
    flags: [
      { flag:'-T', description:'Test config and dump it to stdout' }
    ],
    examples: [
      { platform:'linux', cmd:'sudo nginx -T 2>&1 | grep server_name', note:'Find all server_name entries' }
    ],
    relatedCommands: ['nginx_test','nginx_config_path']
  },
  {
    id: 'nginx_edit_config',
    category: 'nginx',
    subcategory: 'Configuration',
    title: 'Edit main Nginx config',
    command: { linux: 'sudo nano /etc/nginx/nginx.conf', mac: 'nano /usr/local/etc/nginx/nginx.conf' },
    descriptionShort: 'Open nginx.conf in a text editor',
    descriptionLong: 'Opens the main Nginx configuration file for editing. Always run nginx -t after editing to validate syntax.',
    searchKeywords: ['nginx','edit','nginx.conf','nano','config'],
    intentKeywords: ['edit nginx config','open nginx.conf'],
    flags: [],
    examples: [
      { platform:'linux', cmd:'sudo vim /etc/nginx/nginx.conf', note:'Edit with vim' }
    ],
    relatedCommands: ['nginx_test','nginx_reload']
  },

  // ── Virtual Hosts / Server Blocks ────────────────────────────
  {
    id: 'nginx_list_sites',
    category: 'nginx',
    subcategory: 'Virtual Hosts',
    title: 'List available & enabled sites',
    command: { linux: 'ls /etc/nginx/sites-available/ && ls /etc/nginx/sites-enabled/', mac: 'ls /usr/local/etc/nginx/servers/' },
    descriptionShort: 'Show all configured Nginx virtual hosts',
    descriptionLong: 'Lists all site config files in sites-available and which ones are symlinked into sites-enabled (active).',
    searchKeywords: ['nginx','sites','virtual host','server block','list'],
    intentKeywords: ['list nginx sites','show virtual hosts'],
    flags: [],
    examples: [
      { platform:'linux', cmd:'ls -la /etc/nginx/sites-enabled/', note:'Show symlinks for enabled sites' }
    ],
    relatedCommands: ['nginx_enable_site','nginx_disable_site']
  },
  {
    id: 'nginx_enable_site',
    category: 'nginx',
    subcategory: 'Virtual Hosts',
    title: 'Enable a site (server block)',
    command: { linux: 'sudo ln -s /etc/nginx/sites-available/example.com /etc/nginx/sites-enabled/', mac: '' },
    descriptionShort: 'Activate a virtual host config by creating a symlink',
    descriptionLong: 'Creates a symbolic link from sites-available to sites-enabled to activate a site. Follow with nginx -t && systemctl reload nginx.',
    searchKeywords: ['nginx','enable site','symlink','sites-enabled','virtual host'],
    intentKeywords: ['enable nginx site','activate virtual host'],
    flags: [],
    examples: [
      { platform:'linux', cmd:'sudo ln -s /etc/nginx/sites-available/myapp /etc/nginx/sites-enabled/ && sudo nginx -t && sudo systemctl reload nginx', note:'Enable and reload' }
    ],
    relatedCommands: ['nginx_disable_site','nginx_reload','nginx_test']
  },
  {
    id: 'nginx_disable_site',
    category: 'nginx',
    subcategory: 'Virtual Hosts',
    title: 'Disable a site (server block)',
    command: { linux: 'sudo rm /etc/nginx/sites-enabled/example.com', mac: '' },
    descriptionShort: 'Deactivate a virtual host by removing its symlink',
    descriptionLong: 'Removes the symlink from sites-enabled to disable the site without deleting its config from sites-available.',
    searchKeywords: ['nginx','disable site','remove symlink','sites-enabled'],
    intentKeywords: ['disable nginx site','deactivate virtual host'],
    flags: [],
    examples: [
      { platform:'linux', cmd:'sudo rm /etc/nginx/sites-enabled/myapp && sudo systemctl reload nginx', note:'Disable and reload' }
    ],
    relatedCommands: ['nginx_enable_site','nginx_reload']
  },

  // ── Reverse Proxy ────────────────────────────────────────────
  {
    id: 'nginx_proxy_pass',
    category: 'nginx',
    subcategory: 'Reverse Proxy',
    title: 'Create reverse proxy config',
    command: { linux: 'sudo nano /etc/nginx/sites-available/myapp', mac: 'nano /usr/local/etc/nginx/servers/myapp.conf' },
    descriptionShort: 'Set up Nginx as a reverse proxy to an upstream app',
    descriptionLong: 'Creates a server block that proxies requests to a backend service (e.g., Node.js on port 3000). Includes proxy headers for correct IP forwarding.',
    searchKeywords: ['nginx','reverse proxy','proxy_pass','upstream','node','backend'],
    intentKeywords: ['nginx reverse proxy','proxy to node','nginx proxy_pass'],
    flags: [],
    examples: [
      { platform:'linux', cmd:`cat > /etc/nginx/sites-available/myapp << 'EOF'
server {
    listen 80;
    server_name example.com;
    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_cache_bypass $http_upgrade;
    }
}
EOF`, note:'Full reverse proxy block for Node.js' }
    ],
    relatedCommands: ['nginx_enable_site','nginx_test','nginx_reload']
  },
  {
    id: 'nginx_load_balance',
    category: 'nginx',
    subcategory: 'Reverse Proxy',
    title: 'Configure load balancing',
    command: { linux: 'sudo nano /etc/nginx/nginx.conf', mac: '' },
    descriptionShort: 'Distribute traffic across multiple upstream servers',
    descriptionLong: 'Uses the upstream block to round-robin balance requests across multiple backend instances.',
    searchKeywords: ['nginx','load balance','upstream','round robin'],
    intentKeywords: ['nginx load balancing','upstream nginx','nginx round robin'],
    flags: [],
    examples: [
      { platform:'linux', cmd:`upstream myapp {
    server 127.0.0.1:3000;
    server 127.0.0.1:3001;
    server 127.0.0.1:3002;
}
server {
    location / { proxy_pass http://myapp; }
}`, note:'Round-robin across 3 app instances' }
    ],
    relatedCommands: ['nginx_proxy_pass']
  },

  // ── SSL / HTTPS ──────────────────────────────────────────────
  {
    id: 'nginx_ssl_certbot',
    category: 'nginx',
    subcategory: 'SSL / HTTPS',
    title: 'Obtain SSL cert with Certbot',
    command: { linux: 'sudo certbot --nginx -d example.com -d www.example.com', mac: '' },
    descriptionShort: 'Get and auto-configure a free Let\'s Encrypt SSL certificate',
    descriptionLong: 'Uses Certbot to obtain a Let\'s Encrypt certificate and automatically update the Nginx config for HTTPS.',
    searchKeywords: ['certbot','ssl','https','letsencrypt','tls','certificate'],
    intentKeywords: ['ssl certificate nginx','https nginx','letsencrypt certbot'],
    flags: [
      { flag:'--nginx',  description:'Use the Nginx plugin to auto-configure HTTPS' },
      { flag:'-d',       description:'Domain name (repeat for multiple)' },
      { flag:'--dry-run',description:'Test without actually issuing a certificate' }
    ],
    examples: [
      { platform:'linux', cmd:'sudo certbot --nginx -d mysite.com --redirect', note:'Obtain cert and force HTTPS redirect' },
      { platform:'linux', cmd:'sudo certbot renew --dry-run',                  note:'Test auto-renewal' }
    ],
    relatedCommands: ['nginx_ssl_renew','nginx_test','nginx_reload']
  },
  {
    id: 'nginx_ssl_renew',
    category: 'nginx',
    subcategory: 'SSL / HTTPS',
    title: 'Renew SSL certificates',
    command: { linux: 'sudo certbot renew', mac: '' },
    descriptionShort: 'Renew all Let\'s Encrypt certificates nearing expiry',
    descriptionLong: 'Certbot will check and renew any certificates that expire within 30 days. Add --pre-hook/--post-hook to reload Nginx.',
    searchKeywords: ['certbot','renew','ssl','certificate','expire'],
    intentKeywords: ['renew ssl','renew certificate nginx','certbot renew'],
    flags: [
      { flag:'--dry-run', description:'Simulate renewal without modifying files' },
      { flag:'--force-renewal', description:'Force renewal even if not near expiry' }
    ],
    examples: [
      { platform:'linux', cmd:'sudo certbot renew --post-hook "systemctl reload nginx"', note:'Reload Nginx after renewal' }
    ],
    relatedCommands: ['nginx_ssl_certbot']
  },
  {
    id: 'nginx_ssl_self_signed',
    category: 'nginx',
    subcategory: 'SSL / HTTPS',
    title: 'Generate self-signed SSL certificate',
    command: { linux: 'sudo openssl req -x509 -nodes -days 365 -newkey rsa:2048 -keyout /etc/ssl/private/nginx-selfsigned.key -out /etc/ssl/certs/nginx-selfsigned.crt', mac: 'openssl req -x509 -nodes -days 365 -newkey rsa:2048 -keyout nginx-selfsigned.key -out nginx-selfsigned.crt' },
    descriptionShort: 'Create a self-signed TLS cert for testing/dev',
    descriptionLong: 'Generates a self-signed X.509 certificate valid for 365 days. Not trusted by browsers in production — use Certbot for public sites.',
    searchKeywords: ['openssl','self-signed','ssl','certificate','dev','https'],
    intentKeywords: ['self signed certificate','dev ssl nginx','openssl self signed'],
    flags: [
      { flag:'-x509',   description:'Output a self-signed certificate' },
      { flag:'-nodes',  description:'Do not encrypt the private key' },
      { flag:'-days',   description:'Certificate validity in days' },
      { flag:'-newkey', description:'Generate new key (rsa:2048)' }
    ],
    examples: [],
    relatedCommands: ['nginx_ssl_certbot']
  },
  {
    id: 'nginx_ssl_config',
    category: 'nginx',
    subcategory: 'SSL / HTTPS',
    title: 'HTTPS server block config',
    command: { linux: 'sudo nano /etc/nginx/sites-available/example.com', mac: '' },
    descriptionShort: 'Configure an HTTPS server block with SSL directives',
    descriptionLong: 'Example server block using SSL certificates, HTTP→HTTPS redirect, modern TLS protocols, and HSTS header.',
    searchKeywords: ['nginx','https','ssl','tls','server block','ssl_certificate'],
    intentKeywords: ['nginx https config','ssl server block','nginx tls setup'],
    flags: [],
    examples: [
      { platform:'linux', cmd:`server {
    listen 80;
    server_name example.com;
    return 301 https://$host$request_uri;
}
server {
    listen 443 ssl http2;
    server_name example.com;
    ssl_certificate     /etc/letsencrypt/live/example.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/example.com/privkey.pem;
    ssl_protocols       TLSv1.2 TLSv1.3;
    ssl_ciphers         HIGH:!aNULL:!MD5;
    add_header Strict-Transport-Security "max-age=31536000" always;
    location / { proxy_pass http://localhost:3000; }
}`, note:'Full HTTPS + HTTP redirect block' }
    ],
    relatedCommands: ['nginx_ssl_certbot','nginx_proxy_pass']
  },

  // ── Logs ─────────────────────────────────────────────────────
  {
    id: 'nginx_access_log',
    category: 'nginx',
    subcategory: 'Logs',
    title: 'Tail Nginx access log',
    command: { linux: 'sudo tail -f /var/log/nginx/access.log', mac: 'tail -f /usr/local/var/log/nginx/access.log' },
    descriptionShort: 'Stream live Nginx access log',
    descriptionLong: 'Follow the access log in real time to see incoming HTTP requests, response codes, and client IPs.',
    searchKeywords: ['nginx','access log','tail','monitor','requests'],
    intentKeywords: ['view nginx access log','tail nginx log','live nginx log'],
    flags: [],
    examples: [
      { platform:'linux', cmd:"sudo tail -f /var/log/nginx/access.log | awk '{print $1, $7, $9}'", note:'Show IP, URL and status code only' }
    ],
    relatedCommands: ['nginx_error_log','nginx_logs']
  },
  {
    id: 'nginx_error_log',
    category: 'nginx',
    subcategory: 'Logs',
    title: 'Tail Nginx error log',
    command: { linux: 'sudo tail -f /var/log/nginx/error.log', mac: 'tail -f /usr/local/var/log/nginx/error.log' },
    descriptionShort: 'Stream live Nginx error log',
    descriptionLong: 'Monitors the error log for configuration problems, upstream failures, and server errors.',
    searchKeywords: ['nginx','error log','tail','debug','errors'],
    intentKeywords: ['nginx error log','view nginx errors','nginx debug log'],
    flags: [],
    examples: [
      { platform:'linux', cmd:'sudo tail -n 100 /var/log/nginx/error.log', note:'Show last 100 error lines' }
    ],
    relatedCommands: ['nginx_access_log','nginx_logs']
  },
  {
    id: 'nginx_log_format',
    category: 'nginx',
    subcategory: 'Logs',
    title: 'Configure custom log format',
    command: { linux: 'sudo nano /etc/nginx/nginx.conf', mac: '' },
    descriptionShort: 'Define a custom access log format in nginx.conf',
    descriptionLong: 'The log_format directive in the http block lets you customize what is logged for each request.',
    searchKeywords: ['nginx','log format','access log','custom log','log_format'],
    intentKeywords: ['nginx custom log format','nginx log_format'],
    flags: [],
    examples: [
      { platform:'linux', cmd:`log_format main '$remote_addr - $remote_user [$time_local] '
    '"$request" $status $body_bytes_sent '
    '"$http_referer" "$http_user_agent"';
access_log /var/log/nginx/access.log main;`, note:'Standard combined log format' }
    ],
    relatedCommands: ['nginx_access_log']
  },

  // ── Performance & Caching ────────────────────────────────────
  {
    id: 'nginx_gzip',
    category: 'nginx',
    subcategory: 'Performance',
    title: 'Enable gzip compression',
    command: { linux: 'sudo nano /etc/nginx/nginx.conf', mac: '' },
    descriptionShort: 'Configure gzip compression to reduce response sizes',
    descriptionLong: 'Adds gzip directives to the http block to compress text responses, reducing bandwidth and improving load times.',
    searchKeywords: ['nginx','gzip','compression','performance','optimize'],
    intentKeywords: ['nginx gzip','enable compression nginx','nginx performance'],
    flags: [],
    examples: [
      { platform:'linux', cmd:`gzip on;
gzip_vary on;
gzip_min_length 1024;
gzip_proxied any;
gzip_types text/plain text/css text/xml application/json application/javascript application/xml+rss;`, note:'Add inside the http {} block' }
    ],
    relatedCommands: ['nginx_static_cache']
  },
  {
    id: 'nginx_static_cache',
    category: 'nginx',
    subcategory: 'Performance',
    title: 'Cache static assets',
    command: { linux: 'sudo nano /etc/nginx/sites-available/example.com', mac: '' },
    descriptionShort: 'Set long cache headers for static files',
    descriptionLong: 'Tells browsers to cache static assets (images, CSS, JS) for 30 days to improve repeat visit performance.',
    searchKeywords: ['nginx','cache','static files','expires','performance'],
    intentKeywords: ['nginx static cache','cache assets nginx','browser cache nginx'],
    flags: [],
    examples: [
      { platform:'linux', cmd:`location ~* \\.(jpg|jpeg|png|gif|ico|css|js|woff2)$ {
    expires 30d;
    add_header Cache-Control "public, no-transform";
}`, note:'Add inside your server {} block' }
    ],
    relatedCommands: ['nginx_gzip','nginx_proxy_pass']
  },
  {
    id: 'nginx_rate_limit',
    category: 'nginx',
    subcategory: 'Performance',
    title: 'Configure rate limiting',
    command: { linux: 'sudo nano /etc/nginx/nginx.conf', mac: '' },
    descriptionShort: 'Limit request rate per IP to prevent abuse',
    descriptionLong: 'Uses limit_req_zone in the http block and limit_req in location blocks to throttle incoming requests per IP.',
    searchKeywords: ['nginx','rate limit','throttle','limit_req','ddos','abuse'],
    intentKeywords: ['nginx rate limiting','throttle requests nginx','nginx limit_req'],
    flags: [],
    examples: [
      { platform:'linux', cmd:`# in http block:
limit_req_zone $binary_remote_addr zone=api:10m rate=10r/s;
# in server/location block:
limit_req zone=api burst=20 nodelay;`, note:'10 req/s per IP with burst of 20' }
    ],
    relatedCommands: ['nginx_gzip']
  },
  {
    id: 'nginx_worker_tune',
    category: 'nginx',
    subcategory: 'Performance',
    title: 'Tune worker processes & connections',
    command: { linux: 'sudo nano /etc/nginx/nginx.conf', mac: '' },
    descriptionShort: 'Set worker_processes and worker_connections for high traffic',
    descriptionLong: 'worker_processes should equal the number of CPU cores. worker_connections controls max simultaneous connections per worker.',
    searchKeywords: ['nginx','worker','performance','tune','connections','cpu'],
    intentKeywords: ['nginx workers','tune nginx performance','nginx worker_processes'],
    flags: [],
    examples: [
      { platform:'linux', cmd:`worker_processes auto;          # match CPU cores
events {
    worker_connections 1024;    # per worker
    use epoll;                  # Linux: best I/O event method
    multi_accept on;
}`, note:'Place at top-level and inside events {}' }
    ],
    relatedCommands: ['nginx_gzip']
  },

  // ── Security ─────────────────────────────────────────────────
  {
    id: 'nginx_security_headers',
    category: 'nginx',
    subcategory: 'Security',
    title: 'Add security headers',
    command: { linux: 'sudo nano /etc/nginx/sites-available/example.com', mac: '' },
    descriptionShort: 'Set HTTP security headers (CSP, XSS, clickjacking)',
    descriptionLong: 'Adds common security headers to harden the server against XSS, clickjacking, MIME sniffing, and more.',
    searchKeywords: ['nginx','security','headers','CSP','XSS','HSTS','clickjacking'],
    intentKeywords: ['nginx security headers','harden nginx','nginx csp header'],
    flags: [],
    examples: [
      { platform:'linux', cmd:`add_header X-Frame-Options "SAMEORIGIN" always;
add_header X-XSS-Protection "1; mode=block" always;
add_header X-Content-Type-Options "nosniff" always;
add_header Referrer-Policy "no-referrer-when-downgrade" always;
add_header Content-Security-Policy "default-src 'self' https: data:" always;
add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;`, note:'Add inside server {} or http {} block' }
    ],
    relatedCommands: ['nginx_ssl_config']
  },
  {
    id: 'nginx_hide_version',
    category: 'nginx',
    subcategory: 'Security',
    title: 'Hide Nginx version in headers',
    command: { linux: 'sudo nano /etc/nginx/nginx.conf', mac: '' },
    descriptionShort: 'Disable server_tokens to hide Nginx version',
    descriptionLong: 'Prevents Nginx from revealing its version number in HTTP response headers and error pages.',
    searchKeywords: ['nginx','server_tokens','version','hide','security'],
    intentKeywords: ['hide nginx version','nginx server_tokens off'],
    flags: [],
    examples: [
      { platform:'linux', cmd:`http {
    server_tokens off;
}`, note:'Add server_tokens off inside http {}' }
    ],
    relatedCommands: ['nginx_security_headers']
  },
  {
    id: 'nginx_basic_auth',
    category: 'nginx',
    subcategory: 'Security',
    title: 'Require HTTP Basic Auth',
    command: { linux: "sudo htpasswd -c /etc/nginx/.htpasswd username", mac: "htpasswd -c /usr/local/etc/nginx/.htpasswd username" },
    descriptionShort: 'Password-protect a location with Basic Authentication',
    descriptionLong: 'Creates a .htpasswd file and configures Nginx to require username/password before serving a location.',
    searchKeywords: ['nginx','basic auth','htpasswd','password','protect'],
    intentKeywords: ['nginx password protect','basic auth nginx','htpasswd nginx'],
    flags: [],
    examples: [
      { platform:'linux', cmd:`# 1. Create password file
sudo htpasswd -c /etc/nginx/.htpasswd admin
# 2. Add to location block:
auth_basic "Restricted Area";
auth_basic_user_file /etc/nginx/.htpasswd;`, note:'Install apache2-utils for htpasswd' }
    ],
    relatedCommands: ['nginx_security_headers']
  },
  {
    id: 'nginx_block_ip',
    category: 'nginx',
    subcategory: 'Security',
    title: 'Block IP addresses',
    command: { linux: 'sudo nano /etc/nginx/sites-available/example.com', mac: '' },
    descriptionShort: 'Deny access from specific IP addresses',
    descriptionLong: 'Uses the deny directive in a location or server block to block individual IPs or IP ranges.',
    searchKeywords: ['nginx','block ip','deny','allow','ban','blacklist'],
    intentKeywords: ['block ip nginx','deny ip nginx','nginx ip whitelist'],
    flags: [],
    examples: [
      { platform:'linux', cmd:`location / {
    deny 192.168.1.100;
    deny 10.0.0.0/8;
    allow all;
}`, note:'Deny specific IP and entire subnet' }
    ],
    relatedCommands: ['nginx_rate_limit','nginx_security_headers']
  },

  // ── Debugging & Monitoring ───────────────────────────────────
  {
    id: 'nginx_status_page',
    category: 'nginx',
    subcategory: 'Debugging',
    title: 'Enable Nginx status page',
    command: { linux: 'sudo nano /etc/nginx/sites-available/default', mac: '' },
    descriptionShort: 'Enable the stub_status page for connection metrics',
    descriptionLong: 'The ngx_http_stub_status_module provides a simple page showing active connections, requests, and accepts — useful for monitoring.',
    searchKeywords: ['nginx','status page','stub_status','monitor','metrics'],
    intentKeywords: ['nginx status page','nginx metrics','stub_status module'],
    flags: [],
    examples: [
      { platform:'linux', cmd:`location /nginx_status {
    stub_status;
    allow 127.0.0.1;
    deny all;
}`, note:'Restrict to localhost only' }
    ],
    relatedCommands: ['nginx_status','nginx_access_log']
  },
  {
    id: 'nginx_debug_upstream',
    category: 'nginx',
    subcategory: 'Debugging',
    title: 'Debug upstream connections',
    command: { linux: 'sudo nginx -T 2>&1 | grep upstream', mac: '' },
    descriptionShort: 'Check upstream proxy configuration in parsed config',
    descriptionLong: 'Dumps the full nginx config and filters for upstream blocks to verify reverse proxy settings.',
    searchKeywords: ['nginx','debug','upstream','proxy','troubleshoot'],
    intentKeywords: ['debug nginx proxy','nginx upstream issue','check nginx upstream'],
    flags: [],
    examples: [
      { platform:'linux', cmd:'curl -I http://localhost && sudo tail -20 /var/log/nginx/error.log', note:'Test and check errors together' }
    ],
    relatedCommands: ['nginx_error_log','nginx_dump_config']
  },
];

// Merge: remove any existing nginx commands then add all new ones
const filtered = existing.filter(c => c.category !== 'nginx');
const merged = [...filtered, ...nginx];

writeFileSync(dataFile, JSON.stringify(merged, null, 2));
console.log(`Done. Total: ${merged.length} commands (nginx: ${nginx.length}, was: ${existing.filter(c=>c.category==='nginx').length})`);

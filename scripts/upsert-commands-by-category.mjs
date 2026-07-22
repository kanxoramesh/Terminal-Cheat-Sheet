import { readFile, writeFile, readdir, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');
const dataDir = path.join(projectRoot, 'public', 'data');

function slugify(value){
  return String(value || '')
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'uncategorized';
}

function toTitleFromSlug(slug){
  return String(slug)
    .split('-')
    .filter(Boolean)
    .map(part => part[0].toUpperCase() + part.slice(1))
    .join(' ');
}

function usage(){
  console.log(`\nUsage:\n  node scripts/upsert-commands-by-category.mjs --input <file.json> [--category "Category Name"]\n\nInput can be:\n  - one command object\n  - array of command objects\n\nBehavior:\n  - Reads existing files from public/data\n  - Appends/replaces by id in matching category file\n  - Creates new <category-slug>.json if category does not exist\n`);
}

function parseArgs(argv){
  const args = { input: '', category: '' };
  for(let i = 0; i < argv.length; i += 1){
    const a = argv[i];
    if(a === '--input') args.input = argv[++i] || '';
    else if(a === '--category') args.category = argv[++i] || '';
    else if(a === '--help' || a === '-h') args.help = true;
  }
  return args;
}

async function readJson(filePath){
  const raw = await readFile(filePath, 'utf8');
  return JSON.parse(raw);
}

function normalizeCommands(payload){
  if(Array.isArray(payload)) return payload;
  if(payload && typeof payload === 'object') return [payload];
  return [];
}

function validateCommand(cmd){
  if(!cmd || typeof cmd !== 'object') return 'Command must be an object';
  if(!cmd.id) return 'Missing required field: id';
  if(!cmd.title) return `Missing required field: title for id=${cmd.id}`;
  if(!cmd.command) return `Missing required field: command for id=${cmd.id}`;
  return '';
}

async function loadExistingCategoryFiles(){
  await mkdir(dataDir, { recursive: true });
  const names = await readdir(dataDir);
  const jsonFiles = names.filter(n => n.endsWith('.json')).sort();
  const map = new Map();

  for(const fileName of jsonFiles){
    const slug = fileName.replace(/\.json$/i, '');
    map.set(slug, path.join(dataDir, fileName));
  }

  return map;
}

async function loadCategoryPayload(filePath, fallbackCategory, fallbackSlug){
  try{
    const payload = await readJson(filePath);
    if(Array.isArray(payload)){
      return {
        meta: {
          category: fallbackCategory,
          slug: fallbackSlug,
          count: payload.length,
          generatedAt: new Date().toISOString(),
        },
        commands: payload,
      };
    }

    return {
      meta: {
        category: payload?.meta?.category || fallbackCategory,
        slug: payload?.meta?.slug || fallbackSlug,
        count: Array.isArray(payload?.commands) ? payload.commands.length : 0,
        generatedAt: new Date().toISOString(),
      },
      commands: Array.isArray(payload?.commands) ? payload.commands : [],
    };
  } catch {
    return {
      meta: {
        category: fallbackCategory,
        slug: fallbackSlug,
        count: 0,
        generatedAt: new Date().toISOString(),
      },
      commands: [],
    };
  }
}

async function writeCategoryPayload(filePath, payload){
  payload.meta.count = payload.commands.length;
  payload.meta.generatedAt = new Date().toISOString();
  await writeFile(filePath, `${JSON.stringify(payload, null, 2)}\n`, 'utf8');
}

async function main(){
  const { input, category, help } = parseArgs(process.argv.slice(2));
  if(help || !input){
    usage();
    return;
  }

  const inputPath = path.isAbsolute(input) ? input : path.join(projectRoot, input);
  const inputPayload = await readJson(inputPath);
  const commands = normalizeCommands(inputPayload);

  if(!commands.length){
    throw new Error('No command objects found in input file.');
  }

  for(const cmd of commands){
    const err = validateCommand(cmd);
    if(err) throw new Error(err);
  }

  const categoryFiles = await loadExistingCategoryFiles();
  const updates = new Map();

  for(const original of commands){
    const cmd = { ...original };
    const categoryName = (category || cmd.category || 'Uncategorized').trim();
    const slug = slugify(categoryName);
    const fileName = `${slug}.json`;
    const filePath = categoryFiles.get(slug) || path.join(dataDir, fileName);

    if(!updates.has(slug)){
      const existing = await loadCategoryPayload(filePath, toTitleFromSlug(slug), slug);
      updates.set(slug, { filePath, payload: existing });
    }

    const target = updates.get(slug).payload;
    cmd.category = target.meta.category || toTitleFromSlug(slug);

    const index = target.commands.findIndex(x => x.id === cmd.id);
    if(index >= 0) target.commands[index] = cmd;
    else target.commands.push(cmd);
  }

  for(const [, { filePath, payload }] of updates){
    await writeCategoryPayload(filePath, payload);
  }

  console.log(`Upserted ${commands.length} command(s) across ${updates.size} category file(s) in public/data.`);
}

main().catch(err => {
  console.error(err.message || err);
  process.exitCode = 1;
});

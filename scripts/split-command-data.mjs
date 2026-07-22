import { readFile, writeFile, mkdir, rm } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');
const sourceFile = path.join(projectRoot, 'public', 'commands.json');
const outputDir = path.join(projectRoot, 'public', 'data');

function slugify(value){
  return String(value)
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'uncategorized';
}

async function main(){
  const raw = await readFile(sourceFile, 'utf8');
  const commands = JSON.parse(raw);

  const grouped = new Map();

  for(const command of commands){
    const categoryName = command.category || 'Uncategorized';
    if(!grouped.has(categoryName)) grouped.set(categoryName, []);
    grouped.get(categoryName).push(command);
  }

  await mkdir(outputDir, { recursive: true });
  await rm(path.join(outputDir, 'categories'), { recursive: true, force: true });
  await rm(path.join(outputDir, 'manifest.json'), { force: true });

  for(const [categoryName, items] of grouped.entries()){
    const slug = slugify(categoryName);
    const fileName = `${slug}.json`;
    const filePath = path.join(outputDir, fileName);

    const categoryPayload = {
      meta: {
        category: categoryName,
        slug,
        count: items.length,
        generatedAt: new Date().toISOString(),
      },
      commands: items,
    };

    await writeFile(filePath, `${JSON.stringify(categoryPayload, null, 2)}\n`, 'utf8');
  }

  console.log(`Wrote ${commands.length} commands into ${grouped.size} category files.`);
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});

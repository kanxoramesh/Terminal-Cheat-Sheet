import { cp, mkdir, mkdtemp, rm } from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');
const splitScript = path.join(__dirname, 'split-command-data.mjs');
const publicDataDir = path.join(projectRoot, 'public', 'data');

function parseArgs(argv){
  const result = {
    repo: '',
    branch: 'main',
    targetDir: '',
    push: false,
    message: 'Publish command data',
  };

  for(let index = 0; index < argv.length; index += 1){
    const value = argv[index];
    if(value === '--repo') result.repo = argv[++index] || '';
    else if(value === '--branch') result.branch = argv[++index] || 'main';
    else if(value === '--target-dir') result.targetDir = argv[++index] || '';
    else if(value === '--message') result.message = argv[++index] || result.message;
    else if(value === '--push') result.push = true;
  }

  return result;
}

async function copyDirectory(sourceDir, targetDir){
  await mkdir(targetDir, { recursive: true });
  await cp(sourceDir, targetDir, { recursive: true });
}

async function publishToGitRepository(options){
  const tempDir = await mkdtemp(path.join(os.tmpdir(), 'terminal-cheat-data-'));
  try{
    execFileSync('git', ['clone', '--branch', options.branch, '--single-branch', options.repo, tempDir], {
      stdio: 'inherit',
    });

    const remoteDataDir = path.join(tempDir, 'data');
    await rm(remoteDataDir, { recursive: true, force: true });
    await copyDirectory(publicDataDir, remoteDataDir);

    execFileSync('git', ['-C', tempDir, 'add', 'data'], { stdio: 'inherit' });

    const status = execFileSync('git', ['-C', tempDir, 'status', '--porcelain'], { encoding: 'utf8' }).trim();
    if(!status){
      console.log('No data changes to publish.');
      return;
    }

    if(!options.push){
      console.log(`Dry run complete for ${options.repo} on branch ${options.branch}. Re-run with --push to upload.`);
      return;
    }

    execFileSync('git', ['-C', tempDir, 'commit', '-m', options.message], { stdio: 'inherit' });
    execFileSync('git', ['-C', tempDir, 'push', 'origin', options.branch], { stdio: 'inherit' });
    console.log(`Pushed data files to ${options.repo} on branch ${options.branch}.`);
  } finally {
    await rm(tempDir, { recursive: true, force: true });
  }
}

async function main(){
  const options = parseArgs(process.argv.slice(2));

  execFileSync('node', [splitScript], { stdio: 'inherit' });

  if(options.targetDir){
    const targetDir = path.resolve(projectRoot, options.targetDir);
    await copyDirectory(publicDataDir, targetDir);
    console.log(`Copied generated data to ${targetDir}.`);
    return;
  }

  if(options.repo){
    await publishToGitRepository(options);
    return;
  }

  console.log('Data split completed. Provide --target-dir or --repo to publish the generated files.');
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});

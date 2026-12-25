import { execSync } from 'node:child_process';

/** Owner and repo come from CI or the git remote, so a fork deploys without edits. */
function repoSlug() {
  if (process.env.GITHUB_REPOSITORY) return process.env.GITHUB_REPOSITORY;
  const url = execSync('git remote get-url origin', { encoding: 'utf8' }).trim();
  const match = url.match(/github\.com[:/]([^/]+)\/(.+?)(?:\.git)?$/);
  if (!match) throw new Error(`Cannot read owner/repo from remote: ${url}`);
  return `${match[1]}/${match[2]}`;
}

const [owner, repo] = repoSlug().split('/');
export const site = `https://${owner.toLowerCase()}.github.io`;
export const base = `/${repo}`;
export const repoUrl = `https://github.com/${owner}/${repo}`;

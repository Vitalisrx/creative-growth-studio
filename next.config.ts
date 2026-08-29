import type { NextConfig } from 'next';

const repositoryName = process.env.GITHUB_REPOSITORY?.split('/')[1] ?? '';
const isProjectPage = Boolean(repositoryName && !repositoryName.endsWith('.github.io'));
const pagesBasePath =
  process.env.GITHUB_PAGES === 'true' && isProjectPage ? `/${repositoryName}` : '';

const nextConfig: NextConfig = {
  output: process.env.GITHUB_PAGES === 'true' ? 'export' : undefined,
  basePath: pagesBasePath,
  assetPrefix: pagesBasePath || undefined,
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;

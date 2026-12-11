/** @type {import('next').NextConfig} */
const repo = 'nitro-chem';

const nextConfig = {
  output: 'export',
  basePath: `/${repo}`,
  assetPrefix: `/${repo}/`,
  images: { unoptimized: true },
  trailingSlash: true,
  reactStrictMode: true,
  env: { NEXT_PUBLIC_BASE_PATH: `/${repo}` },
};

export default nextConfig;

/** @type {import('next').NextConfig} */

const nextConfig = {
  output: 'export',
  distDir: '../public',
  env: {
    name: 'Apnovi Kasm Repo',
    description: 'Apnovi Kasm supported workspaces.',
    icon: 'https://github.com/Apnovi/kasm-registry/1.0/img/logo.svg',
    listUrl: 'https://github.com/Apnovi/kasm-registry/',
    contactUrl: 'https://github.com/Apnovi/kasm-registry/issues',
  },
  reactStrictMode: true,
  basePath: '/kasm-registry/1.1',
  trailingSlash: true,
  images: {
    unoptimized: true,
  }
}

module.exports = nextConfig

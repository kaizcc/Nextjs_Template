import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Pure static site: `npm run build` emits plain HTML/CSS/JS into `out/`,
  // deployable to any static host (Vercel, Netlify, GitHub Pages, Nginx...).
  output: 'export',
  trailingSlash: true,
  // Don't let `next dev` write an AGENTS.md into the repo.
  agentRules: false,
  experimental: { agentUpgrade: false },
};

export default nextConfig;

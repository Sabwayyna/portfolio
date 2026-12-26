/** @type {import('next').NextConfig} */
const nextConfig = {
  // Plain static files, so the site can live on GitHub Pages for free.
  output: "export",
  trailingSlash: true,
  agentRules: false,
  // Empty on sabrinawu.me. The deploy workflow fills it in while the site is
  // still being tested at username.github.io/repository.
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || "",
};

export default nextConfig;

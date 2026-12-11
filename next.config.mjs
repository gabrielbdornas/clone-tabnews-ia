/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    // O CSS é mínimo: embutido no HTML, evita uma requisição que bloqueia
    // a primeira exibição da página.
    inlineCss: true,
  },
};

export default nextConfig;

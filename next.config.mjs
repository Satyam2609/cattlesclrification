/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",   // GitHub Pages ke liye static export
  images: {
    unoptimized: true
  },
  basePath: "/kettlesfrontend",   // apna repo name
  assetPrefix: "/kettlesfrontend/",
};

export default nextConfig;

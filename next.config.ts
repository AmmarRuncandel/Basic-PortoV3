import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Situs sepenuhnya statis: `next build` menghasilkan folder `out/`.
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;

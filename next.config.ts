import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      new URL("https://picsum.photos/200/300"),
      new URL("https://picsum.photos/300/200"),
      new URL("https://picsum.photos/400/300"),
      new URL("https://placehold.co/600x400"),
    ],
  },
};

export default nextConfig;

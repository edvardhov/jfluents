import path from "path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  outputFileTracingRoot: path.join(__dirname),
  transpilePackages: ["@fluentui/react-components", "@fluentui/react-icons"],
  turbopack: {
    root: path.join(__dirname),
  },
};

export default nextConfig;

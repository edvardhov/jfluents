import path from "path";
import type { NextConfig } from "next";

const isGithubPages = process.env.GITHUB_PAGES === "true";
const repoBasePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "/jfluents";

const nextConfig: NextConfig = {
  ...(isGithubPages
    ? {
        output: "export",
        basePath: repoBasePath,
        assetPrefix: `${repoBasePath}/`,
        trailingSlash: true,
      }
    : {
        output: "standalone",
        outputFileTracingRoot: path.join(__dirname),
      }),
  transpilePackages: ["@fluentui/react-components", "@fluentui/react-icons"],
  turbopack: {
    root: path.join(__dirname),
  },
};

export default nextConfig;

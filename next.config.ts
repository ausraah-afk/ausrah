
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  sassOptions: {
    // We are using CSS import for Bootstrap now, so specific includePaths for node_modules are not strictly required 
    // unless we go back to SCSS imports. Keeping it clean for now.
    silenceDeprecations: ['legacy-js-api', 'import'],
  },
};

export default nextConfig;

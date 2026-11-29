import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  reactStrictMode: true,
  ...(process.env.STATIC_EXPORT === "1" ? {
    output: "export" as const,
    basePath: process.env.NEXT_PUBLIC_BASE_PATH ?? "",
    trailingSlash: true,
    images: { unoptimized: true },
  } : {}),
  transpilePackages: ["three"],
  webpack: (config) => {
    // @react-three/drei pulls in hls.js as an optional peer via VideoTexture.
    // Stub it out so builds don't fail when video features aren't used.
    config.resolve = config.resolve ?? {};
    config.resolve.alias = {
      ...(config.resolve.alias as Record<string, string>),
      "hls.js": false,
    } as Record<string, string | false>;
    return config;
  },
  ...(process.env.STATIC_EXPORT === "1" ? {} : { async headers() {
    return [
      {
        source: "/models/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
    ];
  } }),
};

export default withNextIntl(nextConfig);

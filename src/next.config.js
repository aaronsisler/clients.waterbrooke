module.exports = {
  output: "export",
  distDir: "../build",
  trailingSlash: true,
  images: {
    loader: "imgix",
    path: "/",
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn-e-and-b-solutions.s3.amazonaws.com",
        pathname: "/**",
      },
      { protocol: "https", hostname: "beta.waterbrooke.net" },
      { protocol: "https", hostname: "waterbrooke.net" },
    ],
  },
};

export default {
  outputFileTracingRoot: process.cwd(),
  experimental: { cpus: 2 },
  devIndicators: false,
  async redirects() {
    return Object.entries({
      treatments: "services",
      treatment: "services",
      doctors: "team",
      doctor: "team",
      prices: "faq",
      contact: "contact",
      blog: "faq",
      articles: "faq",
      "dental-tourism": "contact",
    }).map(([path, id]) => ({
      source: "/" + path + "/:path*",
      destination: "/#" + id,
      permanent: false,
    }));
  },
};

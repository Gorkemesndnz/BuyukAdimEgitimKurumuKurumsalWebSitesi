import createMDX from "@next/mdx";

const withMDX = createMDX({
  options: {},
});

export default withMDX({
  pageExtensions: ["ts", "tsx", "md", "mdx"],
  images: {
    formats: ["image/avif", "image/webp"],
  },
});

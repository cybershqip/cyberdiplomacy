const base = process.env.NODE_ENV === "production" ? "/cyberdiplomacy" : "";
export default {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  basePath: base,
  env: { NEXT_PUBLIC_BASE_PATH: base },
};

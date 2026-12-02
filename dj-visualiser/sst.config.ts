/// <reference path="./.sst/platform/config.d.ts" />

export default $config({
  app(input) {
    return {
      name: "dj-visualiser",
      removal: input?.stage === "production" ? "retain" : "remove",
      home: "aws",
    };
  },
  async run() {
    const web = new sst.aws.StaticSite("VisualiserWeb", {
      build: {
        command: "pnpm build",
        output: "dist",
      },
      dev: {
        command: "pnpm dev",
      },
    });

    return {
      url: web.url,
    };
  },
});

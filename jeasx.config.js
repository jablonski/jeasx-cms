// https://www.jeasx.dev/configuration

import querystring from "node:querystring";

export default {
  /** @type {() => import("esbuild").BuildOptions} */
  ESBUILD_SERVER_OPTIONS: () => ({
    define: { "process.env.BUILD_ID": `"${Date.now().toString(36)}"` },
  }),

  /** @type {() => import("esbuild").BuildOptions} */
  ESBUILD_BROWSER_OPTIONS: () => ({}),

  /** @type {() => import("bun").BuildConfig} */
  BUN_SERVER_OPTIONS: () => ({
    jsx: { importSource: "jsx-async-runtime" },
    define: { "process.env.BUILD_ID": `"${Date.now().toString(36)}"` },
  }),

  /** @type {() => import("bun").BuildConfig} */
  BUN_BROWSER_OPTIONS: () => ({
    jsx: { importSource: "jsx-async-runtime" },
  }),

  /** @type {(fastify: import("fastify").FastifyInstance) => import("fastify").FastifyInstance} */
  FASTIFY_SERVER: (fastify) =>
    fastify
      .addContentTypeParser(
        "application/octet-stream",
        async (_request, payload) => payload,
      )
      .addContentTypeParser(
        "application/x-www-form-urlencoded",
        { parseAs: "string", bodyLimit: 8 * 1024 },
        async (_request, body) => querystring.parse(body),
      ),

  /** @type {() => import("fastify").FastifyServerOptions} */
  FASTIFY_SERVER_OPTIONS: () => ({
    logger: {
      level: process.env.NODE_ENV === "development" ? "error" : "info",
    },
  }),

  /** @type {() => import("@fastify/send").SendOptions} */
  FASTIFY_SEND_OPTIONS: () => ({
    maxAge: process.env.NODE_ENV === "development" ? 0 : "365d",
  }),
};

/** @type {import('ts-jest').JestConfigWithTsJest} */
export default {
  preset: "ts-jest/presets/default-esm",
  testEnvironment: "node",
  extensionsToTreatAsEsm: [".ts"],
  transform: {
    "^.+\\.tsx?$": [
      "ts-jest",
      {
        useESM: true,
        tsconfig: {
          strict: false,
          esModuleInterop: true,
          moduleResolution: "bundler",
        },
      },
    ],
  },
  transformIgnorePatterns: [
    "/node_modules/(?!superjson|@trpc|hono|drizzle-orm|jose|bcryptjs)"
  ],
  moduleNameMapper: {
    "^@db/(.*)$": "<rootDir>/db/$1",
    "^@contracts/(.*)$": "<rootDir>/contracts/$1",
    "^@server/(.*)$": "<rootDir>/server/$1",
    "^superjson$": "<rootDir>/__tests__/mocks/superjson.ts",
    "^jose$": "<rootDir>/__tests__/mocks/jose.ts",
    "^bcryptjs$": "<rootDir>/__tests__/mocks/bcryptjs.ts",
  },
  testMatch: ["**/__tests__/**/*.test.ts"],
  collectCoverageFrom: [
    "server/**/*.ts",
    "!server/lib/**",
    "!server/kimi/**",
    "!server/boot.ts",
    "!server/mock-store.ts",
  ],
};

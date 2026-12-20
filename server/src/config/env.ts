export function require(name: string) {
  const value = process.env[name];

  if (!value) {
    console.error(`${name} not must be required in .env`);
    process.exit(1);
  }

  return value;
}

export const env = {
  DATABASE_URL: require("DATABASE_URL"),
  PORT: process.env.PORT || 4000,
  WEB_ORIGIN: process.env.WEB_ORIGIN || "http://localhost:3000",
};

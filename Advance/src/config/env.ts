import { config } from "dotenv";

config({
  path: ".env.local",
});


const { PORT, MONGODB_URI } = process.env;

if (!PORT) {
  throw new Error("Define PORT in env");
}

if (!MONGODB_URI) {
  throw new Error("Define MONGODB_URI in env");
}

export { PORT, MONGODB_URI };

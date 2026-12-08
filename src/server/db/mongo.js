import mongoose from "mongoose";
import { appConfig } from "@/server/config";

const globalWithMongoose = global;

const cached = globalWithMongoose._sahayak_mongoose_cache || (globalWithMongoose._sahayak_mongoose_cache = {
  conn: null,
  promise: null,
});

const NETWORK_CODES = new Set(["ECONNREFUSED", "ENOTFOUND", "ETIMEDOUT", "EAI_AGAIN", "ECONNRESET", "ESERVFAIL"]);

/** True when an error means "the database cannot be reached" (DNS, network, server selection). */
export function isDbUnavailableError(error) {
  if (!error) return false;
  const name = String(error.name || "");
  return (
    NETWORK_CODES.has(error.code) ||
    error.syscall === "querySrv" ||
    /ServerSelection|MongoNetwork|MongoParseError/i.test(name) ||
    /querySrv|ECONNREFUSED|ENOTFOUND|getaddrinfo|Server selection timed out/i.test(String(error.message || ""))
  );
}

const OPTIONS = { dbName: "sahayak", autoCreate: true, serverSelectionTimeoutMS: 8000 };

async function connectOnce() {
  try {
    return await mongoose.connect(appConfig.mongoUri, OPTIONS);
  } catch (error) {
    // `mongodb+srv://` needs a DNS SRV lookup. Some routers / ISPs / Windows resolvers refuse it
    // (querySrv ECONNREFUSED). Retry once through public DNS before giving up.
    if (error?.syscall === "querySrv" || /querySrv/.test(String(error?.message))) {
      try {
        const dns = await import("node:dns");
        dns.setServers(["8.8.8.8", "1.1.1.1"]);
        return await mongoose.connect(appConfig.mongoUri, OPTIONS);
      } catch (retryError) {
        throw retryError;
      }
    }
    throw error;
  }
}

export async function connectMongo() {
  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    cached.promise = connectOnce();
  }

  try {
    cached.conn = await cached.promise;
  } catch (error) {
    // Do not keep the rejected promise: the next request must be able to retry.
    cached.promise = null;
    throw error;
  }
  return cached.conn;
}

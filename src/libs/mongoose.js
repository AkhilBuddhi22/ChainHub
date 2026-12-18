import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGO_URI;
const FALLBACK_URI = process.env.MONGO_URI_FALLBACK || process.env.MONGO_URI_LOCAL;

if (!MONGODB_URI) {
  throw new Error('Invalid/Missing environment variable: "MONGO_URI"');
}

let cached = global.mongoose;

if (!cached) {
  cached = global.mongoose = { conn: null, promise: null };
}

export default async function dbConnect() {
  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    const opts = {
      bufferCommands: false,
      serverSelectionTimeoutMS: 8000,
      dbName: process.env.DB_NAME || undefined,
    };

    cached.promise = (async () => {
      try {
        const conn = await mongoose.connect(MONGODB_URI, opts);
        return conn;
      } catch (err) {
        const isNetworkish = err?.name === 'MongooseServerSelectionError' || /ENOTFOUND|ECONNREFUSED|ETIME(?:DOUT|OUT)|EAI_AGAIN/i.test(String(err?.message || ''));
        if (isNetworkish && FALLBACK_URI) {
          // Try fallback (e.g., local MongoDB) for development convenience
          return mongoose.connect(FALLBACK_URI, opts);
        }
        throw err;
      }
    })().catch(error => {
      cached.promise = null;
      throw error;
    });
  }
  cached.conn = await cached.promise;
  return cached.conn;
}

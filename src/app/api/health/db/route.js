import dbConnect from "@/libs/mongoose";

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const mongoose = await dbConnect();
    await mongoose.connection.db.command({ping: 1});
    return Response.json({ ok: true });
  } catch (error) {
    console.error('Database health check failed', {
      name: error.name,
      code: error.code,
      topology: error.reason?.type,
    });
    return Response.json({ ok: false }, { status: 503 });
  }
}

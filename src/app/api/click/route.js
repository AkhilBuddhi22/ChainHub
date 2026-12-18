import {Event} from '@/models/Event';
import dbConnect from "@/libs/mongoose";
export async function POST(req) {
  await dbConnect();
  const url = new URL(req.url);
  const clickedLink = Buffer.from(url.searchParams.get('url') || '', 'base64').toString('utf8');
  const page = url.searchParams.get('page');
  await Event.create({type:'click', uri: clickedLink, page});
  return Response.json(true);
}
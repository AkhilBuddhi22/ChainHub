'use server';
import {authOptions} from "@/app/api/auth/[...nextauth]/route";
import {Page} from "@/models/Page";
import dbConnect from "@/libs/mongoose";
import {getServerSession} from "next-auth";
import {redirect} from "next/navigation";
import {revalidatePath} from "next/cache";

export default async function grabUsername(formData) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email) redirect('/login');
  const username = formData.get('username')?.trim();
  if (!username) return false;
  await dbConnect();
  const existingPageDoc = await Page.findOne({uri:username});
  if (existingPageDoc) {
    return false;
  }
  try {
    await Page.create({uri: username, owner: session.user.email});
  } catch (error) {
    if (error.code === 11000) return false;
    throw error;
  }
  revalidatePath('/account');
  redirect('/account?created=' + encodeURIComponent(username));
}

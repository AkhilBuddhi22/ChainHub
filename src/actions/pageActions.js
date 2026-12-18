'use server';
import {authOptions} from "@/app/api/auth/[...nextauth]/route";
import {Page} from "@/models/Page";
import {User} from "@/models/User";
import dbConnect from "@/libs/mongoose";
import {getServerSession} from "next-auth";

async function updateUserImage(session, imageUrl) {
  const email = session?.user?.email;
  if (!email || typeof imageUrl !== 'string' || !imageUrl) {
    return false;
  }

  const result = await User.updateOne(
    {email},
    {
      $set: {image: imageUrl},
      $setOnInsert: {name: session.user.name || ''},
    },
    {upsert: true},
  );
  return result.matchedCount > 0 || result.upsertedCount > 0;
}

export async function savePageSettings(formData) {
  await dbConnect();
  const session = await getServerSession(authOptions);
  if (session) {
    const dataKeys = [
      'displayName','location',
      'bio', 'bgType', 'bgColor', 'bgImage',
    ];

    const dataToUpdate = {};
    for (const key of dataKeys) {
      if (formData.has(key)) {
        dataToUpdate[key] = formData.get(key);
      }
    }

    await Page.updateOne(
      {owner:session?.user?.email},
      dataToUpdate,
    );

    if (formData.has('avatar')) {
      const saved = await updateUserImage(session, formData.get('avatar'));
      if (!saved) return false;
    }

    return true;
  }

  return false;
}

export async function saveProfileImage(imageUrl) {
  await dbConnect();
  const session = await getServerSession(authOptions);
  return updateUserImage(session, imageUrl);
}

export async function savePageButtons(formData) {
  await dbConnect();
  const session = await getServerSession(authOptions);
  if (session) {
    const buttonsValues = {};
    formData.forEach((value, key) => {
      buttonsValues[key] = value;
    });
    const dataToUpdate = {buttons:buttonsValues};
    await Page.updateOne(
      {owner:session?.user?.email},
      dataToUpdate,
    );
    return true;
  }
  return false;
}

export async function savePageLinks(links) {
  await dbConnect();
  const session = await getServerSession(authOptions);
  if (session) {
    await Page.updateOne(
      {owner:session?.user?.email},
      {links},
    );
  } else {
    return false;
  }
}
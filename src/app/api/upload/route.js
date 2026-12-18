import {PutObjectCommand, S3Client} from "@aws-sdk/client-s3";
import {getServerSession} from "next-auth";
import {authOptions} from "@/app/api/auth/[...nextauth]/route";
import uniqid from "uniqid";

const imageExtensions = new Map([
  ['image/png', 'png'],
  ['image/jpeg', 'jpg'],
  ['image/webp', 'webp'],
  ['image/gif', 'gif'],
  ['image/avif', 'avif'],
]);

export async function POST(req) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email) {
    return Response.json({error: 'Sign in to upload images.'}, {status: 401});
  }
  const formData = await req.formData();
  const file = formData.get('file');
  if (!file || !imageExtensions.has(file.type)) {
    return Response.json({error: 'Choose a PNG, JPEG, WebP, GIF, or AVIF image.'}, {status: 400});
  }
  if (file.size > 4 * 1024 * 1024) {
    return Response.json({error: 'Choose an image under 4 MB.'}, {status: 413});
  }

  const bucketName = process.env.BUCKET_NAME;
  const accessKeyId = process.env.S3_ACCESS_KEY;
  const secretAccessKey = process.env.S3_SECRET_ACCESS_KEY;
  if (!bucketName || !accessKeyId || !secretAccessKey) {
    return Response.json({error: 'Image storage is not configured on the server.'}, {status: 500});
  }

  const s3Client = new S3Client({
    region: 'us-east-1',
    credentials: {
      accessKeyId,
      secretAccessKey,
    },
  });
  const newFilename = uniqid() + '.' + imageExtensions.get(file.type);
  try {
    await s3Client.send(new PutObjectCommand({
      Bucket: bucketName,
      Key: newFilename,
      ACL: 'public-read',
      Body: Buffer.from(await file.arrayBuffer()),
      ContentType: file.type,
    }));
  } catch (error) {
    console.error('Image upload to S3 failed.', error);
    return Response.json({
      error: 'Image upload failed. Check the AWS credentials and S3 bucket permissions.',
    }, {status: 502});
  }

  return Response.json(`https://${bucketName}.s3.amazonaws.com/${newFilename}`);
}

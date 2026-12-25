import 'server-only';
import crypto from 'node:crypto';
import { DeleteObjectCommand, GetObjectCommand, PutObjectCommand, S3Client } from '@aws-sdk/client-s3';
import sharp from 'sharp';

/** Les images envoyées ont une adresse `/images/<nom>.webp` ; le bucket Backblaze reste privé. */
const PREFIX = '/images/';
const NAME = /^[a-f0-9]{32}\.webp$/;

let client: S3Client | undefined;
const s3 = () => {
  client ??= new S3Client({
    endpoint: 'https://s3.us-east-005.backblazeb2.com',
    region: 'us-east-005',
    credentials: {
      accessKeyId: process.env.BACKBLAZE_keyID ?? '',
      secretAccessKey: process.env.BACKBLAZE_applicationKey ?? '',
    },
  });
  return client;
};
const Bucket = process.env.BACKBLAZE_BUCKET_NAME;

export const saveImage = async (file: Buffer) => {
  const Body = await sharp(file, { limitInputPixels: 60_000_000 })
    .rotate()
    .resize({ width: 2000, height: 2000, fit: 'inside', withoutEnlargement: true })
    .webp({ quality: 82 })
    .toBuffer();
  const name = `${crypto.randomBytes(16).toString('hex')}.webp`;
  await s3().send(new PutObjectCommand({ Bucket, Key: name, Body, ContentType: 'image/webp' }));
  return PREFIX + name;
};

export const readImage = async (name: string) => {
  if (!NAME.test(name)) return null;
  try {
    const { Body } = await s3().send(new GetObjectCommand({ Bucket, Key: name }));
    return Body ? Buffer.from(await Body.transformToByteArray()) : null;
  } catch (error) {
    if (error instanceof Error && error.name === 'NoSuchKey') return null;
    throw error;
  }
};

/** Efface une image envoyée depuis le back-office ; ignore celles livrées avec le site. */
export const deleteImage = async (path: string) => {
  const name = path.startsWith(PREFIX) ? path.slice(PREFIX.length) : '';
  if (!NAME.test(name)) return;
  try {
    await s3().send(new DeleteObjectCommand({ Bucket, Key: name }));
  } catch (error) {
    console.error('Image non effacée du stockage :', error);
  }
};

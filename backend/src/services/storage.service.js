import dotenv from "dotenv";
dotenv.config();

import ImageKit from "@imagekit/nodejs";
const client = new ImageKit({
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
});

export async function uploadFile({ buffer, fileName }) {
  const result = await client.files.upload({
    file: await ImageKit.toFile(buffer, fileName),
    fileName,
    folder: "chat-App/UserProfiles",
  });

  return result;
}

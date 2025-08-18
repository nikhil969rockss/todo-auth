import { createHmac } from "crypto";

export function cookieSignature(userId: string) {
  const signature = createHmac("sha256", process.env.SIGNATURE_SECRET as string)
    .update(userId)
    .digest("hex");
  return signature;
}

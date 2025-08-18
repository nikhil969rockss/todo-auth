import { createHmac } from "crypto";
import { cookies } from "next/headers";

export function cookieSignIn(id: string) {
  const signature = createHmac("sha256", process.env.SIGNATURE_SECRET as string)
    .update(id)
    .digest("hex");

  const sessionId = `${id}.${signature}`;
  return { signature, sessionId };
}

export async function verifyCookie() {
  const cookieStore = await cookies();
  const [sessionId, signatureFromCookie] =
    cookieStore.get("SId")?.value.split(".") || [];

  if (!sessionId || !signatureFromCookie) {
    return null;
  }
  const { signature } = cookieSignIn(sessionId);

  if (signature !== signatureFromCookie) return null;

  return sessionId;
}

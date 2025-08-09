import { connectToDb } from "@/lib/connectToDb";

export async function GET(request: Request) {
  await connectToDb();
  return new Response("Hello from the todos A");
}

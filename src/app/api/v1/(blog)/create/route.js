import { getAuthsession } from "@/lib/auth";
import { NextResponse } from "next/server";

export async function GET(request) {
  const session = await getAuthsession();
  console.log(session, "session from the create");
  // const body = await request.json();
  // const {
  //   title,
  //   content,
  //   excerpt,
  //   metaDescription,
  //   category,
  //   keywords,
  //   status,
  //   slug,
  //   ogImage,
  // } = request.body();

  // if (!title || !content || !slug || !category) {
  //   console.log("return");
  // }

  return NextResponse.json({ message: "okay" });
}

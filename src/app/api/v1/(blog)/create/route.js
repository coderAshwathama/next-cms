import { getAuthsession } from "@/lib/auth";
import { NextResponse } from "next/server";

export async function POST(request) {
  const session = await getAuthsession();
  if (!session || !session.user) {
    return NextResponse.json({ message: "unauthorized" }, { status: 403 });
  }

  const body = await request.json();
  const {
    title,
    content,
    excerpt,
    metaDescription,
    category,
    keywords,
    status,
    slug,
    ogImage,
  } = body;
  console.log(title, slug, ogImage, excerpt, content, "content from the body");

  if (!title || !content || !slug || !category || !session.user.id) {
    return NextResponse.json({ message: "missing fields" }, { status: 400 });
  }

  return NextResponse.json({ message: "okay" });
}

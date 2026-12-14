import { getAuthsession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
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
  const statusOfPost = status || "DRAFT";
  try {
    let categoryCheck = await prisma.category.findUnique({
      where: { slug: category },
    });

    if (!categoryCheck) {
      categoryCheck = await prisma.category.create({
        data: {
          title: category.charAt(0).toUpperCase() + category.slice(1),
          slug: category,
        },
      });
    }

    const post = await prisma.post.create({
      data: {
        title: title,
        content,
        slug,
        thumbnail: ogImage || null,
        desc: metaDescription || null,
        keywords: keywords || null,
        excerpt: excerpt || null,
        authorId: session.user.id,
        status: statusOfPost,
        catSlug: categoryCheck.slug,
      },
    });
    return NextResponse.json(post, { status: 201 });
  } catch (error) {
    console.log(error.message);
    return NextResponse.json({
      message: "could not save the post",
      status: 500,
    });
  }
}

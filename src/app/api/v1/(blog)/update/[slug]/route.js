import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

import isAdmin from "@/utils/isAdmin";
import { getServerSession } from "next-auth/next";
import { revalidateTag } from "next/cache";
import { NextResponse } from "next/server";

export async function PUT(request, { params }) {
  const { slug } = params;

  const body = await request.json();
  const {
    title,
    content,
    excerpt,
    metaDescription,
    category,
    keywords,
    status,
    ogImage,
  } = body;

  const session = getServerSession(authOptions);
  const isAdmin = await isAdmin(session);

  console.log(session, "inside put verb the session is given");

  const post = await prisma.findUnique({
    where: {
      slug: slug,
    },
    select: {
      authorId: true,
    },
  });

  if (!post) {
    return NextResponse.json({ message: "Post Not Found" }, { status: 404 });
  }

  const isAuthor = post.authorId === session.user.id;
  if (!isAuthor && !isAdmin) {
    return NextResponse.json({ message: "Not authorized" }, { status: 403 });
  }

  try {
    const updatedPost = await prisma.post.update({
      where: {
        slug,
      },
      data: {
        title: title,
        content,
        thumbnail: ogImage || null,
        desc: metaDescription || null,
        keywords: keywords || null,
        excerpt,
        status,
      },
    });
    revalidateTag(slug);

    return NextResponse.json(updatedPost, { status: 200 });
  } catch (error) {
    console.log(error.message);
    return NextResponse.json(
      { message: "Faild to update post" },
      { status: 500 },
    );
  }
}

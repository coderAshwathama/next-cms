"use client";

import { toast } from "@/hooks/use-toast";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const Editor = dynamic(() => import("@/components/Editor"), {
  ssr: false,
  loading: () => <p className="text-zinc-400">Loading editor...</p>,
});

export default function EditPreviousDraft({ params }) {
  const [post, setPost] = useState();
  const { slug } = params;

  useEffect(() => {
    const fetchPost = async () => {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_BASE_URL}/api/v1/update/${slug}`,
      );
      if (!res.ok) {
        if (res.status === 403)
          toast({
            title: "Uh oh ! ",
            description: "You are not allowed to edit the post",
          });
        else
          toast({
            title: "Uh oh ! ",
            description: "Unable to load post",
          });
      }
      const data = await res.json();

      setPost(data);
    };
    fetchPost();
  }, [slug]);

  const savePost = async ({
    title,
    content,
    excerpt,
    metaDescription,
    keywords,
    status,
    ogImage,
  }) => {
    // console.log(title, "title");
    // console.log(slug, "slug");
    // console.log(ogImage, "ogImage");

    const res = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL}/api/v1/update/${slug}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title,
          content,
          excerpt,
          metaDescription,
          keywords,
          status,
          ogImage,
        }),
      },
    );

    if (!res.ok) {
      throw new Error("Post Updating Failed");
    }
  };

  if (!post) {
    return <></>;
  }
  return (
    <div className="p-8">
      <h1 className="font-bold text-2xl pb-3">Create a New Post</h1>
      <Editor onSave={savePost} initialData={post} />
    </div>
  );
}

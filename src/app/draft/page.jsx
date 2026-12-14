"use client";

import dynamic from "next/dynamic";

const Editor = dynamic(() => import("@/components/Editor"), {
  ssr: false,
  loading: () => <p className="text-zinc-400">Loading editor...</p>,
});

export default function Draft() {
  const savePost = async ({
    title,
    content,
    excerpt,
    metaDescription,
    category,
    keywords,
    status,
    slug,
    ogImage,
  }) => {
    // console.log(title, "title");
    // console.log(slug, "slug");
    // console.log(ogImage, "ogImage");

    const res = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL}/api/v1/create`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title,
          content,
          excerpt,
          metaDescription,
          category,
          keywords,
          status,
          slug,
          ogImage,
        }),
      },
    );

    if (!res.ok) {
      throw new Error("Post saving Failed");
    }
  };
  return (
    <div className="p-8">
      <h1 className="font-bold text-2xl pb-3">Create a New Post</h1>
      <Editor onSave={savePost} />
    </div>
  );
}

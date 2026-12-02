"use client";

import Editor from "@/components/Editor";

export default function Draft() {
  const savePost = ({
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
    console.log(title, "title");
    console.log(slug, "slug");
    console.log(ogImage, "ogImage");
  };
  return (
    <div className="p-8">
      <h1 className="font-bold text-2xl pb-3">Create a New Post</h1>
      <Editor onSave={savePost} />
    </div>
  );
}

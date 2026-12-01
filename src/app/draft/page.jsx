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
      <Editor onSave={savePost} />
    </div>
  );
}

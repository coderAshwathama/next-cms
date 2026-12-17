"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import { slugify } from "slugmaster";
import ImageUpload from "./ImageUpload";

export default function Editor({ onSave, initialData }) {
  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { isSubmitting },
  } = useForm();
  const [content, setContent] = useState("");
  const [ogImage, setOgImage] = useState("");
  const [imageUploadKey, setImageUploadKey] = useState(0);
  const [saveError, setSaveError] = useState("");

  useEffect(() => {
    if (initialData) {
      setValue("title", initialData.title);
      setContent(initialData.content);
      setOgImage(initialData.thumbnail);
      setValue("keywords", initialData.keywords || "");
      setValue("category", initialData.catSlug || "");
      setValue("excerpt", initialData.excerpt || "");
      setValue("metaDescription", initialData.desc || "");
      setValue("status", initialData.status);
    }
  }, [initialData]);

  const handleForm = async (data) => {
    setSaveError("");

    try {
      const generatedSlug = slugify(data.title);
      await onSave({ ...data, slug: generatedSlug, ogImage, content });
      reset();
      setContent("");
      setOgImage("");
      setImageUploadKey((key) => key + 1);
    } catch (error) {
      setSaveError(
        error instanceof Error ? error.message : "Unable to save post.",
      );
    }
  };
  return (
    <section>
      <form className="space-y-4" onSubmit={handleSubmit(handleForm)}>
        <input
          {...register("title")}
          placeholder="Enter the Post Title"
          type="text"
          className="font-bold text-xl bg-zinc-600 px-3 py-2 rounded-sm outline-none w-full "
        />
        <ReactQuill
          value={content}
          onChange={setContent}
          modules={{
            toolbar: [
              [{ header: "1" }, { header: "2" }, { header: "3" }],
              [
                {
                  size: [],
                },
              ],
              ["bold", "italic", "underline", "strike"],
              [
                {
                  list: "ordered",
                },
                {
                  list: "bullet",
                },
              ],
              ["link", "image", "code-block"],
            ],
          }}
          formats={[
            "header",
            "font",
            "size",
            "bold",
            "italic",
            "underline",
            "strike",
            "list",
            "bullet",
            "link",
            "image",
            "code-block",
          ]}
        />

        <input
          {...register("excerpt")}
          placeholder="Enter an  excerpt "
          type="text"
          className="font-bold text-xl bg-zinc-600 px-3 py-2 rounded-sm outline-none w-full "
          rows={3}
        />
        <input
          {...register("category")}
          placeholder="Enter a  category "
          type="text"
          className="font-bold text-xl bg-zinc-600 px-3 py-2 rounded-sm outline-none w-full "
        />
        <h2 className="text-xl font-bold">SEO DATA</h2>
        <ImageUpload
          key={imageUploadKey}
          returnImage={setOgImage}
          preloadedImage={ogImage}
        />

        <input
          {...register("keywords")}
          placeholder="Enter the Keywords "
          type="text"
          className="font-bold text-xl bg-zinc-600 px-3 py-2 rounded-sm outline-none w-full "
        />
        <input
          {...register("metaDescription")}
          placeholder="Enter a Meta  Description "
          type="text"
          className="font-bold text-xl bg-zinc-600 px-3 py-2 rounded-sm outline-none w-full "
        />

        <div className="flex gap-2">
          <select
            {...register("status")}
            className="font-bold text-lg bg-zinc-600 px-3 py-1 rounded-sm outline-none "
          >
            <option value="DRAFT">Draft</option>
            <option value="PUBLISHED">Publish</option>
          </select>
          <button
            type="submit"
            disabled={isSubmitting}
            className="bg-zinc-800 px-3 py-2 rounded cursor-pointer disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? "Saving..." : "Save"}
          </button>
        </div>
        {saveError && (
          <p role="alert" className="text-sm text-red-400">
            {saveError}
          </p>
        )}
      </form>
    </section>
  );
}

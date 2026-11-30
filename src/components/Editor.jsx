"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";

export default function Editor() {
  const { register, handleSubmit } = useForm();
  const [content, setContent] = useState("");

  const handleForm = (data) => {
    console.log(data, "data from hoook form");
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
          className="font-bold text-xl bg-zinc-600 px-3 py-2 rounded-sm outline-none w-full rows={3}"
        />
        <input
          {...register("category")}
          placeholder="Enter a  category "
          type="text"
          className="font-bold text-xl bg-zinc-600 px-3 py-2 rounded-sm outline-none w-full "
        />
        <h2 className="text-xl font-bold">SEO DATA</h2>
        <input
          {...register("description")}
          placeholder="Enter a Meta  Description "
          type="text"
          className="font-bold text-xl bg-zinc-600 px-3 py-2 rounded-sm outline-none w-full "
        />
        <input
          {...register("keywords")}
          placeholder="Enter the Keywords "
          type="text"
          className="font-bold text-xl bg-zinc-600 px-3 py-2 rounded-sm outline-none w-full "
        />
        <button className="bg-zinc-800 px-3 py-2 rounded cursor-pointer  ">
          {" "}
          save
        </button>
      </form>
    </section>
  );
}

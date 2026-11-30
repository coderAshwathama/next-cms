"use client";

import { useForm } from "react-hook-form";

export default function Editor() {
  const { register } = useForm();
  return (
    <section>
      <form className="space-y-4">
        <input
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

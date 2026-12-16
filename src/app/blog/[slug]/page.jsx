import dateFormat from "@/utils/dateFormat";
import { Calendar } from "lucide-react";
import Image from "next/image";

const fetchSingleBlog = async (slug) => {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}/api/v1/get/${slug}`,
  );
  const data = await res.json();
  console.log(data, "single blog");
  return data;
};

export default async function SingleBlog({ params }) {
  const { slug } = params;

  const post = await fetchSingleBlog(slug);
  const tempTags = "SpaceX, Nasa, Exploration ";

  return (
    <section>
      <div className="flex items-center flex-col gap-4">
        <Image
          className="rounded border w-[90%] md:w-[700px]"
          src="/thumbnails/dreams.png"
          width={500}
          height={250}
          alt="page title"
        />
        <h1 className="text-2xl md:text-4xl font-bold">{post.title}</h1>

        <div className="meta-of-a-blog space-y-2">
          <div className="flex gap-2 items-center">
            <Calendar className="text-gray-400 size-4" />
            <p className="text-gray-400 text-xs">
              {" "}
              Created on:
              {dateFormat(new Date(post.createdAt))}
            </p>
          </div>
          <div className="text-xs flex items-center gap-2">
            <p> Category:</p>
            <p className="badge border bg-gray-600/50 border-gray-700 w-fit px-2 py-1 rounded">
              {" "}
              Space Exploration
            </p>
          </div>
          <div className="text-xs flex items-center gap-2">
            <p> Tags:</p>
            {tempTags.split(",").map((tag) => (
              <p className="badge  border bg-gray-600/50 border-gray-700 w-fit px-[4px] py-[2px] rounded">
                {tag}
              </p>
            ))}
          </div>
          {/* <div
            className="content"
            dangerouslySetInnerHTML={{ __html: tempHtml }}
          ></div> */}
        </div>
        <p className="text-sm  w-[90%] md:w-2/3 text-gray-300"></p>
      </div>
    </section>
  );
}

// import { useState } from "react";
// import { storage } from "@/static/firebaseConfig";
// import { ref, uploadBytes, getDownloadURL } from "firebase/storage";

// export default function ImageUpload({ returnImage }) {
//   const [imageasFile, setImageasFile] = useState();
//   const [loading, setLoading] = useState(false);
//   const [imageUrl, setImageUrl] = useState(null);
//   const handleImageAsFile = async (e) => {
//     const image = e.target.files[0];
//     setImageasFile(image);

//     if (image) {
//       uploadToFireBase(image);
//     }
//   };

//   const uploadToFireBase = async (image) => {
//     setLoading(true);
//     const storageRef = ref(storage, `images/${image.name}`);

//     try {
//       await uploadBytes(storageRef, image);
//       const url = await getDownloadURL(storageRef);
//       setImageUrl(url);
//       returnImage(imageUrl);
//       console.log("uploaded to firebase successfully");
//     } catch (error) {
//       console.log("error took place", error.message);
//     } finally {
//       setLoading(false);
//     }
//   };
//   return (
//     <div>
//       <label>
//         <span className="bg-gray-500/10 border border-gray-500 border-dashed p-3 rounded cursor-pointer">
//           Upload Cover Image
//         </span>
//         <input type="file" onChange={handleImageAsFile} hidden />
//       </label>
//     </div>
//   );
// }
"use client";

import { useState } from "react";
import { CLOUD_NAME, UPLOAD_PRESET } from "@/static/cloudinary";

export default function ImageUpload({ returnImage, preloadedImage }) {
  const [imageasFile, setImageasFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [imageUrl, setImageUrl] = useState(null);

  const handleImageAsFile = (e) => {
    const image = e.target.files[0];
    setImageasFile(image);

    if (image) {
      uploadToCloudinary(image);
    }
  };

  const uploadToCloudinary = async (image) => {
    setLoading(true);

    const formData = new FormData();
    formData.append("file", image);
    formData.append("upload_preset", UPLOAD_PRESET);

    try {
      const response = await fetch(
        `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,
        {
          method: "POST",
          body: formData,
        },
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error?.message || "Upload failed");
      }

      setImageUrl(data.secure_url);
      returnImage(data.secure_url);

      console.log("Uploaded to Cloudinary successfully");
    } catch (error) {
      console.log("Error took place:", error.message);
    } finally {
      setLoading(false);
    }
  };

  if (preloadedImage) {
    return (
      <div>
        <label className="w-fit">
          <span className="bg-gray-500/10 border border-gray-500 border-dashed p-3 rounded cursor-pointer">
            {loading ? "Uploading..." : "Upload Cover Image"}
          </span>

          <input
            type="file"
            accept="image/*"
            onChange={handleImageAsFile}
            hidden
            disabled={loading}
          />
        </label>
        ;
        <img
          src={preloadedImage}
          alt="Uploaded Image"
          className=" border border-gray-400 w-64 rounded-md"
        />
        ;
      </div>
    );
  }

  return (
    <div className="flex  flex-col py-2 gap-2 w-full">
      <label className="w-fit">
        <span className="bg-gray-500/10 border border-gray-500 border-dashed p-3 rounded cursor-pointer">
          {loading ? "Uploading..." : "Upload Cover Image"}
        </span>

        <input
          type="file"
          accept="image/*"
          onChange={handleImageAsFile}
          hidden
          disabled={loading}
        />
      </label>

      {imageUrl && (
        <div className="mt-3">
          <h3>Uploaded Successfully</h3>
          <img
            src={imageUrl}
            alt="Uploaded Image"
            className=" border border-gray-400 w-64 rounded-md"
          />
        </div>
      )}
    </div>
  );
}

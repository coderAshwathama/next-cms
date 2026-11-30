import { useState } from "react";
import { storage } from "@/static/firebaseConfig";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";

export default function ImageUpload({ returnImage }) {
  const [imageasFile, setImageasFile] = useState();
  const [loading, setLoading] = useState(false);
  const [imageUrl, setImageUrl] = useState(null);
  const handleImageAsFile = async (e) => {
    const image = e.target.files[0];
    setImageasFile(image);

    if (image) {
      uploadToFireBase(image);
    }
  };

  const uploadToFireBase = async (image) => {
    setLoading(true);
    const storageRef = ref(storage, `images/${image.name}`);

    try {
      await uploadBytes(storageRef, image);
      const url = await getDownloadURL(storageRef);
      setImageUrl(url);
      returnImage(imageUrl);
      console.log("uploaded to firebase successfully");
    } catch (error) {
      console.log("error took place", error.message);
    } finally {
      setLoading(false);
    }
  };
  return (
    <div>
      <label>
        <span className="bg-gray-500/10 border border-gray-500 border-dashed p-3 rounded cursor-pointer">
          Upload Cover Image
        </span>
        <input type="file" onChange={handleImageAsFile} hidden />
      </label>
    </div>
  );
}

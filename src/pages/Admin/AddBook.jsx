import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { useAddBookMutation } from "../../../RTK/service/Bookservice";
import { useUploadImageMutation } from "../../../RTK/service/Globleservice";

const AddBook = () => {
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm();

  const [addBook] = useAddBookMutation();
  const [uploadImage] = useUploadImageMutation();

  const [uploadedImgs, setUploadedImgs] = useState([]); // track all uploaded images

  // Handle file selection and upload
  const handleImgUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Optional preview
    const previewUrl = URL.createObjectURL(file);

    const formData = new FormData();
    formData.append("image", file);

    try {
      const res = await uploadImage(formData).unwrap();
      const imageUrl = res || res.data;
      if (!imageUrl) throw new Error("No URL returned from upload");

      console.log(imageUrl.filePath,"imgurl")

      // Update state and react-hook-form together
    
       
        setValue("bookImg", imageUrl?.filePath,);
      
    } catch (err) {
      console.error("Image upload failed:", err);
      alert("❌ Image upload failed");
    }
  };

  const onSubmit = async (data) => {
    if (!data.bookImg || data.bookImg.length === 0) {
      alert("❌ Please upload at least one image before submitting.");
      return;
    }

    try {
      await addBook(data).unwrap();
      alert("✅ Book added successfully!");
      reset();
      setUploadedImgs([]);
    } catch (err) {
      console.error("Add book failed:", err);
      alert("❌ Failed to add book");
    }
  };

  return (
    <div className="add-book-container">
      <h2>Add New Book</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="admin-form">
        <input
          type="text"
          placeholder="Title"
          {...register("title", { required: "Title is required" })}
        />
        {errors.title && <p className="error">{errors.title.message}</p>}

        <input
          type="text"
          placeholder="Author"
          {...register("author", { required: "Author is required" })}
        />
        {errors.author && <p className="error">{errors.author.message}</p>}

        <input
          type="text"
          placeholder="ISBN"
          {...register("isbn", {
            required: "ISBN is required",
            pattern: { value: /^[0-9-]+$/, message: "Invalid ISBN format" },
          })}
        />
        {errors.isbn && <p className="error">{errors.isbn.message}</p>}

        {/* File input */}
        <input type="file" accept="image/*" onChange={handleImgUpload} />

 

        {/* Preview all uploaded images */}
        <div className="image-preview">
          {uploadedImgs.map((url, idx) => (
            <img key={idx} src={url} alt={`preview-${idx}`} width="100" />
          ))}
        </div>

        <button type="submit" className="btn-submit">
          Add Book
        </button>
      </form>
    </div>
  );
};

export default AddBook;

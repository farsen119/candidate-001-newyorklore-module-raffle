import React, { useState, useRef } from "react";
import { Helmet } from "react-helmet";
import { ToastContainer, toast } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import { addstories } from "../api/CRUD";

const CORAL = "#E91E63";
const CHARCOAL = "#424242";

const Form = () => {
  const fileInputRef = useRef(null);
  const [form, setForm] = useState({
    name: "",
    email: "",
    title: "",
    body: "",
    badge: "",
    media: null,
  });
  const [isUploading, setIsUploading] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");

  // Validation rules
  const validate = () => {
    if (!form.name) return "Name is required";
    if (!form.email) return "Email is required";
    if (!/\S+@\S+\.\S+/.test(form.email)) return "Email is not valid";
    if (!form.title) return "Title is required";
    if (form.title.length > 80) return "Title must be 80 characters or less";
    if (!form.body) return "Story Body is required";
    if (form.body.length < 50) return "Body must be at least 50 characters";
    if (form.body.length > 1000) return "Body must be 1000 characters or less";
    return "";
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleMediaChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (!file.type.match("image.*") && !file.type.match("video.*")) {
      toast.error("Only image or video files allowed.");
      return;
    }

    setIsUploading(true);
    toast.info("Uploading media...");
    // Simulate upload
    setTimeout(() => {
      setForm((prev) => ({
        ...prev,
        media: {
          url: URL.createObjectURL(file),
          fileType: file.type,
        },
      }));
      setIsUploading(false);
      toast.success("Media uploaded!");
    }, 1200);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccessMsg("");
    const errorMsg = validate();
    if (errorMsg) {
      toast.error(errorMsg);
      return;
    }
    try {
      const res = await addstories(form);
      if (res && res.success) {
        setSuccessMsg("✅ Thank you—your story is under review.");
        setForm({
          name: "",
          email: "",
          title: "",
          body: "",
          badge: "",
          media: null,
        });
        if (fileInputRef.current) fileInputRef.current.value = "";
      } else {
        toast.error("Submission failed. Please try again.");
      }
    } catch {
      toast.error("Submission failed. Please try again.");
    }
  };

  return (
    <>
      <Helmet>
        <title>New York Lore – Submit a Story</title>
        <meta name="description" content="Share your NYC story, poem, or urban legend for New York Lore." />
      </Helmet>
      <div className="min-h-screen bg-[#FAFAF4] text-[#424242] flex items-center justify-center py-12 px-4">
        <form
          onSubmit={handleSubmit}
          className="w-full max-w-2xl bg-white rounded-xl shadow-xl p-8"
          style={{
            fontFamily: "'Lora', serif",
            border: `1px solid ${CHARCOAL}`,
            boxShadow: "0 8px 32px rgba(66,66,66,0.09)",
          }}
        >
          <h2
            className="mb-6 text-center"
            style={{
              fontFamily: "'Playfair Display', serif",
              color: CORAL,
              fontSize: 32,
              fontWeight: 700,
            }}
          >
            Submit Your Story
          </h2>
          <div className="space-y-4">
            <div>
              <label htmlFor="name" className="block font-semibold mb-1">
                Name <span style={{ color: CORAL }}>*</span>
              </label>
              <input
                id="name"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                className="w-full border rounded-md px-3 py-2"
                style={{ borderColor: CHARCOAL, fontFamily: "'Lora', serif" }}
              />
            </div>
            <div>
              <label htmlFor="email" className="block font-semibold mb-1">
                Email <span style={{ color: CORAL }}>*</span>
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                required
                className="w-full border rounded-md px-3 py-2"
                style={{ borderColor: CHARCOAL, fontFamily: "'Lora', serif" }}
              />
            </div>
            <div>
              <label htmlFor="title" className="block font-semibold mb-1">
                Title <span style={{ color: CORAL }}>*</span>
              </label>
              <input
                id="title"
                name="title"
                value={form.title}
                onChange={handleChange}
                required
                maxLength={80}
                className="w-full border rounded-md px-3 py-2"
                style={{ borderColor: CHARCOAL, fontFamily: "'Lora', serif" }}
              />
              <span className="text-xs text-gray-500">{form.title.length}/80</span>
            </div>
            <div>
              <label htmlFor="body" className="block font-semibold mb-1">
                Body <span style={{ color: CORAL }}>*</span>
              </label>
              <textarea
                id="body"
                name="body"
                value={form.body}
                onChange={handleChange}
                required
                minLength={50}
                maxLength={1000}
                rows={6}
                className="w-full border rounded-md px-3 py-2 resize-none"
                style={{ borderColor: CHARCOAL, fontFamily: "'Lora', serif" }}
              />
              <span className="text-xs text-gray-500">{form.body.length}/1000</span>
            </div>
            <div>
              <label htmlFor="badge" className="block font-semibold mb-1">
                Badge <span style={{ color: CORAL }}>*</span>
              </label>
              <select
                id="badge"
                name="badge"
                value={form.badge}
                onChange={handleChange}
                required
                className="w-full border rounded-md px-3 py-2"
                style={{ borderColor: CHARCOAL, fontFamily: "'Lora', serif" }}
              >
                <option value="">Select a badge</option>
                <option value="Article">Article</option>
                <option value="Poems">Poems</option>
                <option value="Stories">Stories</option>
              </select>
            </div>
            <div>
              <label className="block font-semibold mb-1">Media (optional)</label>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*,video/*"
                disabled={isUploading}
                onChange={handleMediaChange}
                className="w-full border rounded-md px-3 py-2"
                style={{ borderColor: CHARCOAL, fontFamily: "'Lora', serif" }}
              />
              {form.media && (
                <div className="mt-2 rounded-md border p-2 flex items-center space-x-2" style={{ borderColor: CHARCOAL }}>
                  <span className="text-sm">{form.media.fileType.startsWith("image") ? "Image" : "Video"} attached</span>
                  <button
                    type="button"
                    className="px-3 py-1 rounded bg-gray-200 text-[#E91E63] text-xs"
                    onClick={() => {
                      setForm(f => ({ ...f, media: null }));
                      if (fileInputRef.current) fileInputRef.current.value = "";
                    }}
                  >
                    Remove
                  </button>
                </div>
              )}
            </div>
            {successMsg && (
              <div className="mt-4 text-green-600 font-semibold text-center">
                {successMsg}
              </div>
            )}
          </div>
          <button
            type="submit"
            className="mt-6 w-full py-2 rounded-lg font-bold"
            style={{
              background: CORAL,
              color: "#fff",
              fontFamily: "'Lora', serif",
              boxShadow: "0 2px 8px rgba(233,30,99,0.09)",
              border: "1px solid #E91E63"
            }}
            disabled={isUploading}
          >
            Submit
          </button>
        </form>
        <ToastContainer position="top-right" />
      </div>
    </>
  );
};

export default Form;
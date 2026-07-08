import React, { useState } from "react";
import { uploadVideo } from "../utils/api";
import "./UploadModal.css";

const GENRES = ["Education", "Sports", "Comedy", "Lifestyle", "Technology", "Movies", "Food"];
const RATINGS = ["Anyone", "7+", "12+", "16+", "18+"];

const defaultForm = {
  title: "",
  videoLink: "",
  previewImage: "",
  genre: "Education",
  contentRating: "Anyone",
  releaseDate: new Date().toISOString().split("T")[0],
};

const UploadModal = ({ open, onClose, onSuccess }) => {
  const [form, setForm] = useState(defaultForm);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  if (!open) return null;

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError("");
  };

  const validate = () => {
    if (!form.title.trim()) return "Title is required.";
    if (!form.videoLink.trim()) return "Video URL is required.";
    if (!form.previewImage.trim()) return "Preview image URL is required.";
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const err = validate();
    if (err) { setError(err); return; }

    setLoading(true);
    try {
      await uploadVideo({
        ...form,
        releaseDate: new Date(form.releaseDate).toISOString(),
      });
      setForm(defaultForm);
      onSuccess && onSuccess();
      onClose();
    } catch (err) {
      setError(err?.response?.data?.message || "Upload failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleBackdrop = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <div className="modal-backdrop" onClick={handleBackdrop}>
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <div className="modal__header">
          <h2 className="modal__title" id="modal-title">Upload Video</h2>
          <button className="modal__close" onClick={onClose} aria-label="Close">✕</button>
        </div>

        <form className="modal__form" onSubmit={handleSubmit}>
          <div className="modal__field">
            <label className="modal__label">Video Title *</label>
            <input
              className="modal__input"
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="Enter video title"
            />
          </div>

          <div className="modal__field">
            <label className="modal__label">Video URL * (YouTube link)</label>
            <input
              className="modal__input"
              name="videoLink"
              value={form.videoLink}
              onChange={handleChange}
              placeholder="https://www.youtube.com/watch?v=..."
            />
          </div>

          <div className="modal__field">
            <label className="modal__label">Preview Image URL *</label>
            <input
              className="modal__input"
              name="previewImage"
              value={form.previewImage}
              onChange={handleChange}
              placeholder="https://example.com/thumbnail.jpg"
            />
          </div>

          <div className="modal__row">
            <div className="modal__field">
              <label className="modal__label">Genre</label>
              <select className="modal__select" name="genre" value={form.genre} onChange={handleChange}>
                {GENRES.map((g) => <option key={g} value={g}>{g}</option>)}
              </select>
            </div>

            <div className="modal__field">
              <label className="modal__label">Age Rating</label>
              <select className="modal__select" name="contentRating" value={form.contentRating} onChange={handleChange}>
                {RATINGS.map((r) => <option key={r} value={r}>{r}</option>)}
              </select>
            </div>

            <div className="modal__field">
              <label className="modal__label">Release Date</label>
              <input
                className="modal__input"
                type="date"
                name="releaseDate"
                value={form.releaseDate}
                onChange={handleChange}
              />
            </div>
          </div>

          {error && <p className="modal__error">{error}</p>}

          <div className="modal__actions">
            <button type="button" className="modal__btn modal__btn--cancel" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="modal__btn modal__btn--submit" disabled={loading}>
              {loading ? "Uploading..." : "Upload Video"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UploadModal;

import { useState, useEffect } from "react";
import axios from "axios";
import { FaTrash } from "react-icons/fa";
import "./AdminPage.css";

const AdminPage = () => {
  const [images, setImages] = useState([]);
  const [file, setFile] = useState(null);
  const apiUrl = import.meta.env.VITE_API_URL;

  // Fetch images
  const fetchImages = async () => {
    try {
      const res = await axios.get(`${apiUrl}/api/images`);
      if (Array.isArray(res.data)) {
        setImages(res.data);
      } else {
        setImages([]);
      }
    } catch (err) {
      console.error("Error fetching images:", err);
    }
  };

  useEffect(() => {
    fetchImages();
  }, []);

  // Upload file
  const handleUpload = async () => {
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);

    try {
      await axios.post(`${apiUrl}/api/images/upload`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      fetchImages();
      setFile(null);
    } catch (err) {
      console.error("Upload failed:", err);
    }
  };

  // Delete image
  const handleDelete = async (url) => {
    try {
      const filename = url.split("/").pop();
      await axios.delete(`${apiUrl}/api/images/${filename}`);
      fetchImages();
    } catch (err) {
      console.error("Delete failed:", err);
    }
  };

  return (
    <div className="admin-container">
      <h1 className="admin-title">Admin Panel</h1>

      {/* Upload Section */}
      <div className="upload-section">
        <input
          type="file"
          onChange={(e) => setFile(e.target.files[0])}
          className="upload-input"
        />
        <button onClick={handleUpload} className="upload-btn">
          Upload
        </button>
      </div>

      {/* Images Table */}
      <table className="images-table">
        <thead>
          <tr>
            <th>Image</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {images.length > 0 ? (
            images.map((url, idx) => (
              <tr key={idx}>
                <td>
                  <a href={url} target="_blank" rel="noreferrer">
                    {url}
                  </a>
                </td>
                <td>
                  <button
                    onClick={() => handleDelete(url)}
                    className="delete-btn"
                  >
                    <FaTrash />
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="2" className="no-images">
                No images available
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default AdminPage;

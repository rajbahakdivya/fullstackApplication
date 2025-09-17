import { useState, useEffect } from "react";
import axios from "axios";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import "./LandingPage.css"; // optional for custom styles

const LandingPage = () => {
  const [images, setImages] = useState([]);
  const apiUrl = import.meta.env.VITE_API_URL;

  // Fetch images from backend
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
      setImages([]);
    }
  };

  useEffect(() => {
    fetchImages();
  }, []);

  return (
    <div className="landing-container">
      <h1 className="landing-title">Image Gallery</h1>
      {images.length > 0 ? (
        <Carousel
          showThumbs={false}
          infiniteLoop
          autoPlay
          interval={2000}
          showStatus={false}
        >
          {images.map((url, idx) => (
            <div key={idx}>
              <img src={url} alt={`Slide ${idx}`} />
            </div>
          ))}
        </Carousel>
      ) : (
        <p>No images available.</p>
      )}
    </div>
  );
};

export default LandingPage;

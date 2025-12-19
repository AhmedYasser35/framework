import React from "react";
import { useState } from "react";
import "./portfolio.css";
export default function Portfolio() {
  const [open, setOpen] = useState(false);
  const [currentImage, setCurrentImage] = useState(null);

  const images = [
    { src: "../../src/assets/poert1.png" },
    { src: "../../src/assets/port2.png" },
    { src: "../../src/assets/port3.png" },
    { src: "../../src/assets/poert1.png" },
    { src: "../../src/assets/port2.png" },
    { src: "../../src/assets/port3.png" },
  ];

  const handleImageClick = (src) => {
    setCurrentImage(src);
    setOpen(true);
  };

  const handleCloseModal = () => {
    setOpen(false);
    setCurrentImage(null);
  };

  return (
    <div className="portfolio">
      <div className="title3 pt-5 d-flex flex-column align-items-center">
        <h2 className="text-center fw-bolder fs-1 mb-1 position-relative">
          PORTFOLIO COMPONENT
        </h2>
        <div className="star3 rounded-circle d-flex align-items-center justify-content-center">
          <i className="fa-solid fa-star"></i>
        </div>
      </div>

      <div className="container">
        <div className="row">
          {images.map((image, index) => (
            <div className="col-lg-4 mb-5 p-3" key={index}>
              <div
                className="img-thumbnail rounded-3 position-relative p-0"
                onClick={() => handleImageClick(image.src)}
              >
                <img className="w-100 rounded-3" src={image.src} />
                <div className="layer rounded-3 position-absolute top-0 end-0 start-0 bottom-0 d-flex justify-content-center align-items-center">
                  <i className="fa-solid fa-plus fa-6x text-white "></i>
                </div>
              </div>
              {open && currentImage === image.src && (
                <div
                  className="position-fixed top-0 start-0 w-100 h-100 bg-dark bg-opacity-75 d-flex align-items-center justify-content-center"
                  style={{ zIndex: 99 }}
                  onClick={handleCloseModal}
                >
                  <img
                    src={currentImage}
                    className="img-fluid rounded"
                    style={{ maxHeight: "80%", maxWidth: "90%" }}
                    onClick={(e) => e.stopPropagation()}
                  />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

import React from 'react'
import './about.css'
export default function About() {
  return (
    <>
      <div className="about py-5">
        <div className="content d-flex justify-content-center align-items-center flex-column py-5 mt-5">
          <div className="title1 pt-5">
            <h2 className="text-center text-white fw-bolder fs-1 mb-1 position-relative">
              ABOUT COMPONENT
            </h2>
            <div className="star2 rounded-circle text-white d-flex align-items-center justify-content-center">
              <i class="fa-solid fa-star"></i>
            </div>
          </div>
          <div className="cont">
            <div className="container col-md-11 pb-5 mb-5">
              <div className="row">
                <div className="col-md-6">
                  <p className="text-white">
                    Freelancer is a free bootstrap theme created by Route. The
                    download includes the complete source files including HTML,
                    CSS, and JavaScript as well as optional SASS stylesheets for
                    easy customization.
                  </p>
                </div>
                <div className="col-md-6">
                  <p className="text-white">
                    Freelancer is a free bootstrap theme created by Route. The
                    download includes the complete source files including HTML,
                    CSS, and JavaScript as well as optional SASS stylesheets for
                    easy customization.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

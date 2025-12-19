import React from 'react'
import './Footer.css'
export default function Footer() {
  return (
    <>
      <div className="footer1 py-5 ">
        <div className="container py-5">
          <div className="row">
            <div className="col-md-4 d-flex flex-column text-center text-white">
              <h2>LOCATION</h2>
              <p>2215 John Daniel Drive</p>
              <p>Clark, MO 65243</p>
            </div>
            <div className="col-md-4  text-center text-white">
              <h2 className="mb-3">AROUND THE WEB</h2>
              <span className="border border-1 rounded-circle p-2 me-2">
                <i class="fa-brands fa-facebook"></i>
              </span>
              <span className="border border-1 rounded-circle p-2 me-2">
                <i class="fa-brands fa-twitter"></i>
              </span>
              <span className="border border-1 rounded-circle p-2 me-2">
                <i class="fa-brands fa-linkedin-in"></i>
              </span>
              <span className="border border-1 rounded-circle p-2 me-2">
                <i class="fa-solid fa-globe"></i>
              </span>
            </div>
            <div className="col-md-4 d-flex flex-column text-center text-white">
              <h2>ABOUT FREELANCER</h2>
              <p>Freelance is a free to use, licensed Bootstrap theme</p>
            </div>
          </div>
        </div>
      </div>
      <div className="footer2 d-flex justify-content-center align-items-center text-white py-4">
        <p className='m-0'>Copyright © Your Website 2021</p>
      </div>
    </>
  );
}

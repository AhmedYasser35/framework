import React from 'react'
import './contact.css'
export default function Contact() {
  return (
    <>
      <div className="contact">
        <div className="title pt-5 d-flex flex-column align-items-center">
          <h2 className="text-center fw-bolder fs-1 mb-1 position-relative">
            CONTACT SECTION
          </h2>
          <div className="star rounded-circle d-flex align-items-center justify-content-center">
            <i className="fa-solid fa-star"></i>
          </div>
        </div>
        <div className="form">
          <div className="container col-md-6">
            <div className="mb-3 overflow-hidden">
              <label htmlFor="exampleFormControlInput1" className="form-label">
                userName :
              </label>
              <input
                type="text"
                className="form-control"
                placeholder="userName"
              />
            </div>
            <div className="mb-3 overflow-hidden">
              <label htmlFor="exampleFormControlInput1" className="form-label">
                userAge :
              </label>
              <input
                type="text"
                className="form-control"
                placeholder="userAge"
              />
            </div>
            <div className="mb-3 overflow-hidden">
              <label htmlFor="exampleFormControlInput1" className="form-label">
                userEmail :
              </label>
              <input
                type="email"
                className="form-control"
                placeholder="userEmail"
              />
            </div>
            <div className="mb-3 overflow-hidden">
              <label htmlFor="exampleFormControlInput1" className="form-label">
                userPassword :
              </label>
              <input
                type="password"
                className="form-control"
                placeholder="userPassword"
              />
            </div>
            <button type="button" class="btn text-white mb-4">
              send Message
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

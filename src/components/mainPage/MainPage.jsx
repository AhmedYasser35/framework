import React from 'react'
import avatar from "../../assets/avataaars.svg";
import './mainPage.css'
export default function MainPage() {
  return (
    <>
      <div className="main-page py-5">
        <div className="container col-md-6">
          <div className="content d-flex justify-content-center align-items-center flex-column">
            <div className="image col-md-4 mb-4">
              <img src={avatar} className="w-100" alt="" />
            </div>
            <div className="text position-relative">
              <h2 className="text-center text-white fw-bolder fs-1 mb-1">
                START FRAMEWORK
              </h2>
              <div className="star1 rounded-circle text-white d-flex align-items-center justify-content-center">
                <i class="fa-solid fa-star"></i>
              </div>
            </div>
              <p className='mt-4 text-white'>Graphic Artist - Web Designer - Illustrator</p>
          </div>
        </div>
      </div>
    </>
  );
}

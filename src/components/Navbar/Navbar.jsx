import React from 'react'
import { NavLink, Link } from 'react-router-dom';
import Portfolio from './../Portfolio/Portfolio';

export default function Navbar() {
  return (
    <>
      <nav className="navbar navbar-expand-lg position-fixed top-0  w-100  py-3">
        <div className="container">
          <Link className="navbar-brand text-white fs-2 fw-bold" href="#">
            START FRAMEWORK
          </Link>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNavDropdown"
            aria-controls="navbarNavDropdown"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div
            className="collapse navbar-collapse justify-content-end"
            id="navbarNavDropdown"
          >
            <ul className="navbar-nav">
              <li className="nav-item px-1">
                <NavLink
                  className="nav-link text-white fw-bold"
                  aria-current="page"
                  to="About"
                >
                  ABOUT
                </NavLink>
              </li>
              <li className="nav-item px-1">
                <NavLink
                  className="nav-link  text-white fw-bold"
                  to="Portfolio"
                >
                  PORTFOLIO
                </NavLink>
              </li>
              <li className="nav-item px-1">
                <NavLink className="nav-link  text-white fw-bold" to="Contact">
                  CONTACT
                </NavLink>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
}

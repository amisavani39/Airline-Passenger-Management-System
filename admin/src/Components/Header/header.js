import React from "react";
import { useHistory } from "react-router-dom";
import { FaUserCircle } from "react-icons/fa";

export const Header = () => {
  const history = useHistory();
  return (
    <div>
      <nav
        className="navbar navbar-expand-lg navbar-dark "
        style={{
          backgroundColor: "#1d2434",
          position: "fixed",
          top: 0,
          width: "100%",
          zIndex: 1000,
        }}
      >
        <header className="header">
          <nav>
           
            <div className="logo">
              <a href="index.html">Airport Management System</a>
            </div>
            <input type="checkbox" id="menu-toggle" />
            <label htmlFor="menu-toggle" className="menu-icon">
              ☰
            </label>
            <ul className="menu f-flex nav justify-content-end">
              <li>
                <a href="#">
                <li 
                      className="p_header cursor: pointer"
                      style={{ fontSize: "22px" , cursor: "pointer"}}
                      onClick={() => history.push("/Profile")}
                    >
                      <i className="fa fa-user-circle" ><FaUserCircle /></i>
                    </li>
                </a>
              </li>
            </ul>
          </nav>
        </header>
      </nav>
    </div>
  );
};

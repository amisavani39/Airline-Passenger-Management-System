import React, { useEffect, useState } from "react";
import { Header } from "../Header/header";
import { useHistory } from "react-router-dom/cjs/react-router-dom.min";
import axios from "axios";
import { Sidebar } from "../sidebar";

export const Profile = () => {
  const history = useHistory();
  const [getdata, setdata] = useState([]);

  useEffect(() => {
    axios
      .get(
        `http://localhost:3000/admin_login/show/${localStorage.getItem(
          "adminid"
        )}`
      )
      .then((res) => {
        setdata(res.data.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, [getdata]);

  const logout = () => {
    history.push("/");
    localStorage.clear();
    sessionStorage.clear();
  };

  return (
    <Sidebar
      profile={
        <>
          <div
            style={{
              backgroundImage: "url(images/about.jpg)",
              backgroundRepeat: "no-repeat",
              backgroundSize: "cover",
              backgroundPosition: "center",
              zIndex: -1,
            }}
          >
            <Header />
            <div className="containerprofile">
              <div className="svg-background" />
              <div className="svg-background2" />
              <div className="circle" />
              <img
                className="profile-img"
                src={"http://localhost:3000/images/" + getdata.image}
              />
              <div className="text-container">
                <p className="title-text">
                  <b>{getdata.name}</b>
                </p>
                <p className="info-text">{getdata.email}</p>
                <p className="desc-text">{getdata.mno}</p>
                <button
                  type="button"
                  className="btn btn-dark"
                  onClick={() => logout()}
                >
                  Logout
                </button>
              </div>
            </div>
          </div>
        </>
      }
    />
  );
};

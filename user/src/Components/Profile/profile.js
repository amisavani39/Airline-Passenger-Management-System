import React, { useEffect, useState } from "react";
import { Header } from "../Header/header";
import { Footer } from "../Footer/footer";
import { useHistory } from "react-router-dom/cjs/react-router-dom.min";
import axios from "axios";

export const Profile = () => {
  const history = useHistory();
  const [getdata, setdata] = useState([]);

  useEffect(() => {
    axios
      .get(
        `http://localhost:3000/user_login/show/${localStorage.getItem(
          "userid"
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
    <div
      style={{
        // backgroundImage: "url(images/about.jpg)",
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
        backgroundPosition: "center",
        zIndex: -1,
      }}
    >
      <Header />
      <div className="profile-container">
        <img
         src={"http://localhost:3000/images/" + getdata.image}
          alt="Profile Picture"
          className="profile-picture"
        />
        <div className="profile-info">
          <h2>{getdata.name}</h2>
          <p>{getdata.email}</p>
          <p>{getdata.mno}</p>
          <button
            type="button"
            className="btn profilebtn"
            onClick={() => logout()}
          >
            Logout
          </button>

        </div>
      </div>

      <Footer />
    </div>
  );
};

import React, { useEffect, useState } from "react";
import { Header } from "../Header/header";
import { Footer } from "../Footer/footer";
import axios from "axios";
import { Bookingcardprops } from "./bookingcardprops";
import moment from "moment";
import { Sidebar } from "../sidebar";

export const Booking = () => {
  const [getdata, setdata] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    axios
      .get("http://localhost:3000/booking/view")
      .then((res) => {
        setdata(res.data.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, [getdata]);

  const handleSearch = (event) => {
    setSearchTerm(event.target.value);
  };

  const filteredName = getdata.filter((booking) =>
    booking.pname.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <Sidebar
        booking={
          <>
            <Header />

            <div className="p-5">
              <div className="container-fluid py-5">
                <div className="container text-center">
                  <h1
                    className="text-dark text-uppercase position-relative lines"
                    style={{ marginTop: "80px" }}
                  >
                    <span className="line"></span>
                    Booking
                    <span className="line"></span>
                  </h1>
                </div>
              </div>
              <div className="text-center">
                <div className="mt-4">
                  <input
                    type="text"
                    placeholder="Search Airlines  name..."
                    value={searchTerm}
                    onChange={handleSearch}
                    className="form-control"
                    style={{ maxWidth: "300px", margin: "0 auto" }}
                  />
                </div>
              </div>
            </div>

            <div className="table-responsive">
              <table className="table table-light table-hover">
                <thead>
                  <tr className="table-dark text-center">
                    <th>Counter</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Mobile No</th>
                    <th>Gender</th>
                    <th>Birthdate</th>
                    <th>Origin</th>
                    <th>Destination</th>
                    <th>Seat No</th>
                    <th>Class</th>
                    <th>Register Date</th>
                    <th>Airlines Number</th>
                    <th>Airlines Name</th>
                    <th>Take of Time</th>
                    <th>Date</th>
                    <th>Price</th>
                  </tr>
                </thead>
                <tbody className="text-center">
                  {filteredName.map((el, index) => {
                    const date = moment(el.date).format("MM/DD/YYYY");
                    const rdate = moment(el.rdate).format("MM/DD/YYYY");
                    const bdate = moment(el.birthdate).format("MM/DD/YYYY");
                    return (
                      <Bookingcardprops
                        key={el._id}
                        counter={index + 1}
                        name={el.name}
                        email={el.email}
                        mno={el.mno}
                        gender={el.gender}
                        birthdate={bdate}
                        origin={el.origin}
                        destination={el.destination}
                        seat={el.seat}
                        aclass={el.aclass}
                        rdate={rdate}
                        pno={el.pno}
                        pname={el.pname}
                        takeoftime={el.takeoftime}
                        date={date}
                        price={el.price}
                      />
                    );
                  })}
                </tbody>
              </table>
            </div>
          </>
        }
      />
    </div>
  );
};

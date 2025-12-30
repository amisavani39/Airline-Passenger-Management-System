import React, { useEffect, useState } from "react";
import { Header } from "../Header/header";
import { useHistory } from "react-router-dom/cjs/react-router-dom.min";

import { Sidebar } from "../sidebar";

export const Home = () => {
  const history = useHistory();

  return (
    <div>
      <Sidebar
        home={
          <>
            <Header />
          </>
        }
      />
    </div>
  );
};

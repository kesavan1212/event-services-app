// src/App.jsx
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import React from "react";
import { BookingProvider } from "./context/BookingContext";
import ServiceList from "./pages/servicelist";
import './App.css';


function App() {
  return (
    <BookingProvider>
      <ServiceList />
    </BookingProvider>
  );
}

export default App;

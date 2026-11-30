import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js"; // needed for the carousel
import "./components/style.css";
import Navbar from "./components/Navbar.jsx";
import News from "./components/News.jsx";

export default function App() {

  const [category, setCategory] = useState("general");

  const [country, setCountry] = useState("in");

  return (
    <>
      <Navbar
        category={category}
        setCategory={setCategory}
        country={country}
        setCountry={setCountry}
      />

      <News
        category={category}
        country={country}
      />
    </>
  );
}





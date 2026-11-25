import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
// import app from "app"
import AboutMe from "./AboutMe.jsx";
import Contact from "./Contact.jsx";
import Hobbies from "./Hobbies.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AboutMe />
    <Contact />
    <Hobbies />
  </StrictMode>,
);

//when you import a style here, you will apply it to all of your pages.

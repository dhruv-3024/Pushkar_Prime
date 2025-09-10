import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import reportWebVitals from "./reportWebVitals";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// Note for Ayush
// This is the most basic website, a lot of work is to be done. Nonetheless is responsive.
// You could use this as a template to build upon or consider starting from scratch, whatever feels good, upto you.

/* If you wish to add new sections on Homepage go to pages->Homepage.jsx and you can add component there. 
I suggest following the folder structure, keep homepage components in Homepage folder and so on . E.g. Inquiry Form 
*/

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <Navbar />
    {/* The main application component */}
    <App />
    <Footer />
  </React.StrictMode>
);

reportWebVitals();

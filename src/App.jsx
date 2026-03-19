import { useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import CropSuggestions from "./pages/CropSuggestions";
import Marketplace from "./pages/Marketplace";
import "./App.css";

export default function App() {
  const [page, setPage] = useState("home");

  const renderPage = () => {
    switch (page) {
      case "home": return <Home navigate={setPage} />;
      case "crops": return <CropSuggestions />;
      case "market": return <Marketplace />;
      default: return <Home navigate={setPage} />;
    }
  };

  return (
    <div className="app">
      <Navbar currentPage={page} navigate={setPage} />
      <main className="main-content">{renderPage()}</main>
      <footer className="footer">
        <p>🌾 AgriSmart Hub &copy; {new Date().getFullYear()} — Empowering farmers with knowledge</p>
      </footer>
    </div>
  );
}

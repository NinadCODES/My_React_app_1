import { useState } from "react";
import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import "./App.css";
import Login from "./Login"; // Update to './components/Login' if inside a folder

export default function App() {
  return (
    <div>
      <Login />
    </div>
  );
}

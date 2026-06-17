import React from "react";
import { Outlet } from "react-router-dom";
import AnimatedBackground from "./components/AnimatedBackground";
import Navbar from "./components/Navbar";

function App() {
  return (
    <div style={{ minHeight: '100vh', background: '#0a0a0f', color: 'white', fontFamily: 'Inter, system-ui, sans-serif' }}>
      <AnimatedBackground />
      <Navbar />
      <main style={{ maxWidth: '1280px', margin: '0 auto', padding: '24px 16px', position: 'relative', zIndex: 10 }}>
        <Outlet />
      </main>
    </div>
  );
}

export default App;

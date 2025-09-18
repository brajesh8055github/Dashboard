import React, { useState } from "react";
import MenuBar from "./components/MenuBar";
import CSPMDashboard from "./components/CSPMDashboard";
import CWPPDashboard from "./components/CWPPDashboard";
import RegistryScan from "./components/RegistryScan";
import './App.css'


export default function App() {
  const [searchQuery, setSearchQuery] = useState(""); 

  return (
    <div className="min-h-screen bg-gray-50">
      <MenuBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      <CSPMDashboard searchQuery={searchQuery} />
      <CWPPDashboard searchQuery={searchQuery} />
      <RegistryScan searchQuery={searchQuery} />
    </div>
  );
}

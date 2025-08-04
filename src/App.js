import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./components/Login";
import TrainerDashboard from "./components/TrainerDashboard";
import StudentDashboard from "./components/StudentDashboard";

function App() {
  console.log("test:",process.env.REACT_APP_TEST_VAR)
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/trainer" element={<TrainerDashboard />} />
        <Route path="/student" element={<StudentDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
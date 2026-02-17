import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Testing from "./testing.jsx";
import Register from "./Components/MUI/Register.jsx";
import BasicTable from "./Components/BasicTable.jsx";
import SpreadOperator from "./Components/MUI/ES7/SpreadOperator.jsx";
import Arrowfunction from "./Components/MUI/ES7/Arrowfunction.jsx";
import ArrayMethod from "./Components/MUI/ES7/ArrayMethod.jsx";
import Firstapp from "./Firstapp.jsx";


function App() {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          
          <Route path="/register" element={<Register />} />
          <Route path="/testing" element={<Testing />} />
          <Route path="/Firstapp" element={<Firstapp />} />
          <Route path='/Arrowfunction'element={<Arrowfunction/>} />
          <Route path='/ArrayMethod'element={<ArrayMethod/>} />
          <Route path='/SpreadOperator'element={<SpreadOperator/>} />
          
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;

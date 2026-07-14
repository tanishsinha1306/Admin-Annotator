import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./Pages/Login";
import AdminDashboard from "./Pages/AdminDashboard";
import AnnotatorDashboard from "./Pages/AnnotatorDashboard"
import Agreement from "./Pages/Agreement";
import AgreementHistory from "./Pages/AgreementHistory";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/annotator" element={<AnnotatorDashboard />} />
        <Route path="/agreement" element={<Agreement/>}/>
        <Route path="/agreement-history" element={<AgreementHistory/>}/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
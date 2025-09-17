import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import DocumentPage from "./pages/DocumentPage";

function App() {
  return (
    <BrowserRouter >
      <Routes >
        <Route path="/" element={<LandingPage />}/>
        <Route path="/document/:id" element={<DocumentPage />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import AppHeader from "./components/Header.jsx";
import Home from "./components/Home.jsx";
import ChatBot from "./components/ChatBot.jsx";
import Events from "./components/Events.jsx";
import RoadMap from "./components/RoadMap.jsx";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AppHeader />}>
          <Route index element={<Navigate to="/home" replace />} />
          <Route path="home" element={<Home />} />
          <Route path="chatbot" element={<ChatBot />} />
          <Route path="events" element={<Events />} />
          <Route path="roadmap" element={<RoadMap />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
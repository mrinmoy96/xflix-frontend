import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { VideoProvider } from "./context/VideoContext";
import Header from "./components/Header";
import UploadModal from "./components/UploadModal";
import HomePage from "./pages/HomePage";
import VideoPage from "./pages/VideoPage";

const App = () => {
  const [uploadOpen, setUploadOpen] = useState(false);

  return (
    <BrowserRouter>
      <VideoProvider>
        <Header onUploadClick={() => setUploadOpen(true)} />
        <UploadModal
          open={uploadOpen}
          onClose={() => setUploadOpen(false)}
          onSuccess={() => {
            // Optionally refresh after upload
          }}
        />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/video/:id" element={<VideoPage />} />
        </Routes>
      </VideoProvider>
    </BrowserRouter>
  );
};

export default App;

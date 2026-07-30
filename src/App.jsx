import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import MainContent from "./components/MainContent";

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="h-screen bg-yellow-50 overflow-hidden">
      <div className="flex h-screen">
        {/* Sidebar */}
        <Sidebar
          isSidebarOpen={isSidebarOpen}
          setIsSidebarOpen={setIsSidebarOpen}
        />

        {/* Right Section */}
        <main className="flex-1 overflow-y-auto">
          <Navbar setIsSidebarOpen={setIsSidebarOpen} />
          <MainContent />
        </main>
      </div>
    </div>
  );
}

export default App;

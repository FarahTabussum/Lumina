import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import MainContent from "./components/MainContent";

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-yellow-50">
      <div className="flex min-h-screen">
        {/* Sidebar */}
        <Sidebar
          isSidebarOpen={isSidebarOpen}
          setIsSidebarOpen={setIsSidebarOpen}
        />

        {/* Right Section */}
        <main className="w-full lg:w-3/4 overflow-y-auto">
          <Navbar setIsSidebarOpen={setIsSidebarOpen} />
          <MainContent />
        </main>
      </div>
    </div>
  );
}

export default App;

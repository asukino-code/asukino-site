import { useState } from "react";

import Header from "./components/Header";

import Home from "./pages/Home";
import About from "./pages/About";
import Daily from "./pages/Daily";
import Museum from "./pages/Museum";

function App() {

  // 現在の画面
  const [currentPage, setCurrentPage] = useState("home");

  // 画面一覧
  const pages = {
    home: <Home />,
    about: <About />,
    daily: <Daily />,
    museum: <Museum />
  };

  return (
    <div>
      <Header
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />

      <main>
        {pages[currentPage]}
      </main>
    </div>
  );
}

export default App;
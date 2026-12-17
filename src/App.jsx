import { useState } from "react";

// 表示する画面の一覧
const pages = [
  { id: "home", name: "HOME" },
  { id: "about", name: "あすきのについて" },
  { id: "daily", name: "気になる日常" },
  { id: "museum", name: "3Dミュージアム" },
];

function App() {

  // 現在表示している画面を「HOME」に設定
  const [currentPage, setCurrentPage] = useState("home");

  // 保存されたIDと一致する画面を探す
  const selectedPage = pages.find(
    (page) => page.id === currentPage
  );

  return (
    <div>

      {/* ヘッダー：画面を選択する */}
      <header>
        <h2>あすきの</h2>

        {/* 画面切り替え用のナビゲーションメニュー */}
        <nav>
          {/* ページ一覧（pages）から各画面のボタンを自動生成する */}
          {pages.map((page) => (
            <button
              key={page.id}
              onClick={() => setCurrentPage(page.id)} // クリック時に表示する画面を切り替える
            >
              {page.name}
            </button>
          ))}
        </nav>
      </header>

      <hr />

      {/* 画面名を表示 */}
      <main>
        <h1>{selectedPage.name}</h1>
      </main>

    </div>
  );
}

export default App;
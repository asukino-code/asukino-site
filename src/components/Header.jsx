const pages = [
    { id: "home", name: "HOME" },
    { id: "about", name: "あすきのについて" },
    { id: "daily", name: "気になる日常" },
    { id: "museum", name: "3Dミュージアム" }
];

function Header({ currentPage, setCurrentPage }) {
    return (
        <header>
            <h2>あすきの</h2>

            <nav>
                {pages.map((page) => (
                    <button
                        key={page.id}
                        onClick={() => setCurrentPage(page.id)}
                    >
                        {page.name}
                    </button>
                ))}
            </nav>
        </header>
    );
}

export default Header;
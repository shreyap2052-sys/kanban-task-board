function Header({ searchTerm, setSearchTerm }) {
  return (
    <header className="header">
      <h1>Kanban Task Board</h1>

      <input
        type="text"
        placeholder="Search tasks..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
    </header>
  );
}

export default Header;
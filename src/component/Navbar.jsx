function Navbar({ lightTheme, onToggleTheme }) {
  return (
    <>
    <header className="site-header">
      <nav className="navbar">

        {/* Logo */}
        <div className="logo">S</div>

        {/* Navigation Links */}
        <ul className="nav-links">
          <li>
            <a href="#about">ABOUT</a>
          </li>

          <li>
            <a href="#skills">SKILLS</a>
          </li>

          <li>
            <a href="#project">PROJECTS</a>
          </li>

          <li>
            <a href="#contact">CONTACTS</a>
          </li>
        </ul>

        {/* Theme Toggle */}
        <button
          className="theme-toggle"
          onClick={onToggleTheme}
          aria-label="Toggle theme"
        >
          {lightTheme ? "🌞" : "🌛"}
        </button>

      </nav>
    </header>
    </>
  );
}

export default Navbar;
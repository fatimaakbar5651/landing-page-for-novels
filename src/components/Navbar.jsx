function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        <h2>Novel World</h2>
      </div>

      <ul className="nav-links">
        <li><a href="#home">Home</a></li>
        <li><a href="#novels">Novels</a></li>
        <li><a href="#">Categories</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </nav>
  );
}

export default Navbar;
function Navbar(){
    return(
        <nav className="navbar">
            <div className="logo">
                YB<span>.</span>
            </div>

            <ul className="nav-links">
                <li><a href="#home">Home</a></li>
                <li><a href="#about">About</a></li>
                <li><a href="#skills">Skills</a></li>
                <li><a href="#projects">Projects</a></li>
                <li><a href="#contact">Contact</a></li>
                <li><a href="#experience">Experience</a></li>
            </ul>

            <a href="#content" className="nav-button">
                Let's Connect
            </a>
        </nav>
    );
}

export default Navbar;
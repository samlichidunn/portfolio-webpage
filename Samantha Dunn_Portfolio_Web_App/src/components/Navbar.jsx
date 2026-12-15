import { useState } from 'react';
import { NavLink } from 'react-router-dom';

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    const closeMenu = () => setMenuOpen(false);

    return (
        <header className="site-header">

            <nav className="nav-shell container">

                <NavLink
                    to="/"
                    className="brand"
                    onClick={closeMenu}
                >
                    <span className="brand-mark">
                        SD<span>.</span>
                    </span>

                    <span className="brand-name">
                        SAMANTHA DUNN
                        <small>SOFTWARE DEVELOPER</small>
                    </span>
                </NavLink>


                <button
                    className="menu-toggle"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle navigation"
                    aria-expanded={menuOpen}
                >
                    <span></span>
                    <span></span>
                </button>


                <div className={`nav-links ${menuOpen ? 'is-open' : ''}`}>

                    <NavLink to="/" end onClick={closeMenu}>
                        HOME
                    </NavLink>

                    <NavLink to="/projects" onClick={closeMenu}>
                        PROJECTS
                    </NavLink>

                    <NavLink to="/about" onClick={closeMenu}>
                        ABOUT
                    </NavLink>

                    <NavLink
                        to="/contact"
                        className="nav-contact"
                        onClick={closeMenu}
                    >
                        CONTACT <span>↗</span>
                    </NavLink>

                </div>

            </nav>

        </header>
    );
}
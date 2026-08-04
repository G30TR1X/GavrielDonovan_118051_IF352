import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";

function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    const navLinkClass = ({ isActive }: { isActive: boolean }) =>
        `transition-colors duration-200 ${isActive
            ? "text-primary"
            : "text-text-muted hover:text-text"
        }`;

    const closeMenu = () => setMenuOpen(false);

    return (
        <header className="sticky top-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl">

            <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">

                {/* Logo */}
                <Link
                    to="/"
                    className="group flex items-center gap-3"
                    onClick={closeMenu}
                >
                    <div className="h-3 w-3 rounded-full bg-primary shadow-[0_0_20px_#2E7D32]" />

                    <div>

                        <h1 className="font-heading text-xl leading-none text-text transition group-hover:text-primary sm:text-2xl lg:text-3xl">
                            NORMAL GAMES
                        </h1>

                        <p className="hidden text-xs uppercase tracking-[0.3em] text-text-muted sm:block">
                            Indie Game Studio
                        </p>

                    </div>

                </Link>

                {/* Desktop Navigation */}
                <div className="hidden items-center gap-8 text-sm uppercase tracking-wider md:flex">

                    <NavLink
                        to="/"
                        end
                        className={navLinkClass}
                    >
                        Home
                    </NavLink>

                    <NavLink
                        to="/games"
                        className={navLinkClass}
                    >
                        Games
                    </NavLink>

                    <NavLink
                        to="/contact"
                        className={navLinkClass}
                    >
                        Contact
                    </NavLink>

                </div>

                {/* Mobile Button */}
                <button
                    className="rounded-lg p-2 transition hover:bg-surface md:hidden"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle navigation menu"
                >
                    {menuOpen ? (
                        <X size={24} />
                    ) : (
                        <Menu size={24} />
                    )}
                </button>

            </nav>

            {/* Mobile Menu */}
            {menuOpen && (
                <div className="border-t border-border bg-background md:hidden">

                    <div className="mx-auto flex max-w-7xl flex-col px-6 py-4">

                        <NavLink
                            to="/"
                            end
                            className={`${navLinkClass({ isActive: false })} py-3`}
                            onClick={closeMenu}
                        >
                            Home
                        </NavLink>

                        <NavLink
                            to="/games"
                            className={`${navLinkClass({ isActive: false })} py-3`}
                            onClick={closeMenu}
                        >
                            Games
                        </NavLink>

                        <NavLink
                            to="/contact"
                            className={`${navLinkClass({ isActive: false })} py-3`}
                            onClick={closeMenu}
                        >
                            Contact
                        </NavLink>

                    </div>

                </div>
            )}

        </header>
    );
}

export default Navbar;
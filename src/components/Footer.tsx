import { Link } from "react-router-dom";

function Footer() {
    return (
        <footer className="border-t border-border bg-surface">

            <div className="mx-auto grid max-w-7xl gap-12 px-6 py-14 md:grid-cols-3">

                <div>

                    <h2 className="font-heading text-3xl">
                        NORMAL GAMES
                    </h2>

                    <p className="mt-4 max-w-sm text-text-muted">
                        Creating memorable interactive experiences through
                        creativity, innovation, and a passion for games.
                    </p>

                </div>

                <div>

                    <h3 className="mb-5 text-lg font-heading">
                        Quick Links
                    </h3>

                    <div className="flex flex-col gap-3 text-text-muted">

                        <Link
                            to="/"
                            className="transition hover:text-primary"
                        >
                            Home
                        </Link>

                        <Link
                            to="/games"
                            className="transition hover:text-primary"
                        >
                            Our Games
                        </Link>

                        <Link
                            to="/contact"
                            className="transition hover:text-primary"
                        >
                            Contact Us
                        </Link>

                    </div>

                </div>

                <div>

                    <h3 className="mb-5 text-lg font-heading">
                        Contact
                    </h3>

                    <div className="space-y-3 text-text-muted">

                        <p>
                            📧 gavriel10donovan@gmail.com
                        </p>

                        <p>
                            📞 +62 815 5675 2086
                        </p>

                        <p>
                            📍 UMN, Tangerang, Banten, Indonesia
                        </p>

                    </div>

                </div>

            </div>

            <div className="border-t border-border py-6">

                <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 text-sm text-text-muted md:flex-row">

                    <p>
                        © 2026 Normal Games. All rights reserved.
                    </p>

                    <p>
                        Built with React • Tailwind CSS • Vite
                    </p>

                </div>

            </div>

        </footer>
    );
}

export default Footer;
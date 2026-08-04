import { Clock3 } from "lucide-react";
import { Link } from "react-router-dom";

function Games() {
    return (
        <main className="relative overflow-hidden">

            <div className="absolute left-1/2 top-24 h-[450px] w-[450px] -translate-x-1/2 rounded-full bg-primary/15 blur-[180px]" />

            <section className="relative mx-auto my-4 flex min-h-[80vh] max-w-5xl flex-col items-center justify-center px-6 text-center">

                <div className="mb-8 flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-5 py-2 text-primary">

                    <Clock3 size={16} />

                    <span className="text-sm uppercase tracking-[0.2em]">
                        Coming Soon
                    </span>

                </div>

                <h1 className="font-heading text-6xl md:text-8xl">
                    OUR GAMES
                </h1>

                <p className="mt-8 max-w-2xl text-lg leading-8 text-text-muted">
                    Our developers are currently hard at work crafting the
                    first generation of Normal Games titles.
                    We're excited to share more when the time is right.
                </p>

                <div className="mt-16 w-full rounded-3xl border border-dashed border-primary/40 bg-surface p-12">

                    <div className="mx-auto flex h-48 max-w-md items-center justify-center rounded-2xl border border-border bg-background">

                        <div>

                            <p className="font-heading text-3xl text-primary">
                                PROJECT UNKNOWN
                            </p>

                            <p className="mt-4 text-text-muted">
                                Reveal Coming Soon...
                            </p>

                        </div>

                    </div>

                </div>

                <Link
                    to="/contact"
                    className="mt-12 rounded-full border border-primary px-8 py-3 text-primary transition hover:bg-primary hover:text-white"
                >
                    Stay Connected
                </Link>

            </section>

        </main>
    );
}

export default Games;
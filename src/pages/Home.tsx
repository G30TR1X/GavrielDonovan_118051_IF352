import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import GoogleMap from "../components/GoogleMap";

function Home() {
    return (
        <main>

            <section className="relative my-4 overflow-hidden">

                <div className="absolute left-1/2 top-0 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-primary/15 blur-[180px]" />
                <div className="absolute -right-48 top-32 h-[350px] w-[350px] rounded-full bg-primary/10 blur-[150px]" />

                <div className="relative mx-auto grid min-h-[70vh] max-w-7xl items-center gap-12 px-6 py-12 lg:min-h-[85vh] lg:grid-cols-[1fr_460px]">

                    {/* Hero Content */}
                    <div className="order-2 lg:order-1">

                        <span className="rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-xs uppercase tracking-[0.3em] text-primary">
                            Independent Game Studio
                        </span>

                        <h1 className="mt-8 max-w-4xl font-heading text-4xl leading-none sm:text-5xl md:text-6xl xl:text-8xl">
                            BUILDING
                            <br />
                            WORLDS
                            <br />
                            WORTH
                            <br />
                            PLAYING.
                        </h1>

                        <p className="mt-8 max-w-2xl text-base leading-7 text-text-muted sm:text-lg sm:leading-8">
                            At <span className="text-primary">Normal Games</span>,
                            we create immersive experiences that combine engaging
                            gameplay, memorable worlds, and meaningful storytelling.
                        </p>

                        <div className="mt-10 flex flex-col gap-4 sm:flex-row">

                            <Link
                                to="/games"
                                className="flex items-center justify-center gap-2 rounded-full bg-primary px-8 py-3 font-medium transition hover:bg-primary-hover"
                            >
                                Explore Games
                                <ArrowRight size={18} />
                            </Link>

                            <Link
                                to="/contact"
                                className="rounded-full border border-primary px-8 py-3 text-center text-primary transition hover:bg-primary hover:text-white"
                            >
                                Contact Us
                            </Link>

                        </div>

                    </div>

                    {/* Studio Map */}
                    <div className="order-1 lg:order-2">

                        <div className="rounded-3xl border border-primary/20 bg-surface p-5 shadow-[0_0_60px_rgba(46,125,50,0.15)]">

                            <div className="mb-5">

                                <div className="mb-3 flex items-center gap-2">

                                    <div className="h-2.5 w-2.5 rounded-full bg-primary" />

                                    <span className="text-xs uppercase tracking-[0.25em] text-text-muted">
                                        Studio Location
                                    </span>

                                </div>

                                <h2 className="font-heading text-3xl">
                                    Visit Our Studio
                                </h2>

                                <p className="mt-2 text-sm leading-6 text-text-muted">
                                    Multimedia Nusantara University
                                    <br />
                                    Tangerang, Indonesia
                                </p>

                            </div>

                            <GoogleMap />

                            <p className="mt-4 text-xs text-text-muted">
                                * Demonstration location used for this fictional company profile.
                            </p>

                        </div>

                    </div>

                </div>

            </section>

            {/* Studio Stats */}
            <section className="mx-auto max-w-7xl px-6">

                <div className="grid gap-6 rounded-3xl border border-border bg-surface p-10 md:grid-cols-4">

                    {[
                        ["2026", "Founded"],
                        ["∞", "Ideas"],
                        ["1", "Game In Development"],
                        ["100%", "Passion"],
                    ].map(([value, label]) => (
                        <div key={label} className="text-center">
                            <h3 className="font-heading text-5xl text-primary">
                                {value}
                            </h3>

                            <p className="mt-3 text-text-muted">
                                {label}
                            </p>
                        </div>
                    ))}

                </div>

            </section>

            {/* About */}
            <section className="mx-auto max-w-7xl px-6 py-24">

                <div className="grid gap-16 lg:grid-cols-2">

                    <div>

                        <span className="text-sm uppercase tracking-[0.25em] text-primary">
                            About Us
                        </span>

                        <h2 className="mt-4 font-heading text-5xl">
                            Small Studio.
                            <br />
                            Big Ambitions.
                        </h2>

                    </div>

                    <div className="space-y-6 text-lg leading-8 text-text-muted">

                        <p>
                            Normal Games is an independent game studio driven by
                            a passion for building memorable and meaningful
                            interactive experiences.
                        </p>

                        <p>
                            We believe every great game starts with a simple
                            idea and grows through creativity, experimentation,
                            and countless iterations.
                        </p>

                    </div>

                </div>

            </section>

            {/* Featured Games */}
            <section className="mx-auto max-w-7xl px-6 pb-24">

                <div className="rounded-3xl border border-border bg-surface p-10">

                    <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">

                        <div>

                            <span className="text-sm uppercase tracking-[0.25em] text-primary">
                                Featured Games
                            </span>

                            <h2 className="mt-4 font-heading text-5xl">
                                Something Exciting
                                <br />
                                Is On The Way.
                            </h2>

                            <p className="mt-6 max-w-xl text-lg text-text-muted">
                                Our first title is currently in development.
                                Stay tuned as we prepare to reveal more about
                                our upcoming adventures.
                            </p>

                        </div>

                        <Link
                            to="/games"
                            className="rounded-full bg-primary px-8 py-4 font-medium transition hover:bg-primary-hover"
                        >
                            View Games
                        </Link>

                    </div>

                </div>

            </section>

        </main>
    );
}

export default Home;
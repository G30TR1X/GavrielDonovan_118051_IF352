function Home() {
    return (
        <main>
            {/* Hero */}
            <section className="relative overflow-hidden">
                <div className="mx-auto flex min-h-[85vh] max-w-7xl flex-col justify-center px-6">

                    <span className="mb-4 text-primary">
                        Independent Game Studio
                    </span>

                    <h1 className="max-w-4xl text-6xl font-heading leading-tight md:text-8xl">
                        NORMAL
                        <br />
                        GAMES
                    </h1>

                    <p className="mt-8 max-w-2xl text-xl text-text-muted">
                        We craft memorable interactive experiences that combine
                        creative gameplay, immersive worlds, and thoughtful
                        storytelling.
                    </p>

                    <div className="mt-10 flex gap-4">
                        <button className="rounded-full bg-primary px-8 py-3 transition hover:bg-primary-hover">
                            Our Games
                        </button>

                        <button className="rounded-full border border-primary px-8 py-3 text-primary transition hover:bg-primary hover:text-white">
                            Contact Us
                        </button>
                    </div>

                </div>

                {/* Background Glow */}
                <div className="absolute -right-64 top-20 h-[500px] w-[500px] rounded-full bg-primary opacity-20 blur-[180px]" />
            </section>

            {/* About Preview */}
            <section className="mx-auto max-w-7xl px-6 py-24">

                <div className="rounded-3xl bg-surface p-10">

                    <h2 className="text-5xl">
                        Who We Are
                    </h2>

                    <p className="mt-6 max-w-3xl text-lg text-text-muted">
                        Normal Games is a fictional independent game studio
                        focused on designing unique gameplay experiences.
                        We believe games should surprise players, spark
                        curiosity, and leave lasting memories long after the
                        credits roll.
                    </p>

                </div>

            </section>
        </main>
    );
}

export default Home
function ContactUs() {
    return (
        <main className="mx-auto max-w-7xl px-6 py-20">

            <h1 className="text-6xl">
                Contact Us
            </h1>

            <p className="mt-4 max-w-2xl text-lg text-text-muted">
                Have a question, partnership opportunity, or simply want to say
                hello? We'd love to hear from you.
            </p>

            <div className="mt-16 grid gap-10 lg:grid-cols-2">

                {/* Company Info */}
                <div className="rounded-3xl bg-surface p-8">

                    <h2 className="text-3xl">
                        Normal Games
                    </h2>

                    <div className="mt-8 space-y-6 text-text-muted">

                        <div>
                            <h3 className="text-lg text-text">
                                Email
                            </h3>

                            <p>hello@normalgames.com</p>
                        </div>

                        <div>
                            <h3 className="text-lg text-text">
                                Phone
                            </h3>

                            <p>+62 XXX XXXX XXXX</p>
                        </div>

                        <div>
                            <h3 className="text-lg text-text">
                                Address
                            </h3>

                            <p>
                                Fictional Office<br />
                                Yogyakarta, Indonesia
                            </p>
                        </div>

                    </div>

                </div>

                {/* Contact Form */}
                <div className="rounded-3xl bg-surface p-8">

                    <div className="space-y-5">

                        <input
                            placeholder="Your Name"
                            className="w-full rounded-xl bg-background p-4 outline-none"
                        />

                        <input
                            placeholder="Email Address"
                            className="w-full rounded-xl bg-background p-4 outline-none"
                        />

                        <textarea
                            rows={6}
                            placeholder="Message"
                            className="w-full rounded-xl bg-background p-4 outline-none"
                        />

                        <button className="rounded-full bg-primary px-8 py-3 transition hover:bg-primary-hover">
                            Send Message
                        </button>

                    </div>

                </div>

            </div>

        </main>
    );
}

export default ContactUs
import { useState } from "react";
import emailjs from "@emailjs/browser";

function ContactUs() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [subject, setSubject] = useState("");
    const [message, setMessage] = useState("");

    const sendEmail = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        // Implementation for sending email

        try {
            await emailjs.sendForm(
                import.meta.env.VITE_EMAILJS_SERVICE_ID,
                import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
                e.currentTarget,
                import.meta.env.VITE_EMAILJS_PUBLIC_KEY
            );

            alert("Email sent successfully!");

            setName("");
            setEmail("");
            setSubject("");
            setMessage("");
        } catch (err) {
            console.error(err);
            alert("Failed to send email. Please try again later.");
        }
    };

    return (
        <main className="relative overflow-hidden bg-background">

            <div className="absolute left-1/2 top-0 h-[400px] w-[400px] -translate-x-1/2 rounded-full bg-primary/15 blur-[150px]" />

            <section className="relative mx-auto max-w-7xl px-6 py-24">

                <div className="mb-20 text-center">

                    <span className="text-primary uppercase tracking-[0.25em]">
                        CONTACT
                    </span>

                    <h1 className="mt-4 font-heading text-5xl md:text-7xl">
                        Let's Build Something Amazing
                    </h1>

                    <p className="mx-auto mt-6 max-w-3xl text-lg text-text-muted">
                        Whether you're interested in our games,
                        a collaboration, publishing opportunities,
                        or simply want to connect, we'd love to hear
                        from you.
                    </p>

                </div>

                <div className="grid gap-10 lg:grid-cols-[420px_1fr]">

                    <div className="rounded-3xl border border-border bg-surface p-8">

                        <h2 className="font-heading text-3xl">
                            Get in Touch
                        </h2>

                        <p className="mt-3 text-text-muted">
                            We usually respond within
                            1–2 business days.
                        </p>

                        <div className="mt-10 space-y-8">

                            <div>
                                <p className="text-sm uppercase tracking-wider text-primary">
                                    Email
                                </p>

                                <p className="mt-1 text-lg">
                                    gavriel10donovan@gmail.com
                                </p>
                            </div>

                            <div>
                                <p className="text-sm uppercase tracking-wider text-primary">
                                    Phone
                                </p>

                                <p className="mt-1 text-lg">
                                    +62 815 5675 2086
                                </p>
                            </div>

                            <div>
                                <p className="text-sm uppercase tracking-wider text-primary">
                                    Studio
                                </p>

                                <p className="mt-1 text-lg leading-relaxed">
                                    Universitas Multimedia Nusantara
                                    <br />
                                    Tangerang, Banten
                                    <br />
                                    Indonesia
                                </p>
                            </div>

                        </div>

                    </div>

                    {/* FORM */}
                    <form
                        onSubmit={sendEmail}
                        className="rounded-3xl border border-border bg-surface p-8 md:p-10"
                    >

                        <h2 className="font-heading text-3xl">
                            Send us a message
                        </h2>

                        <p className="mt-3 text-text-muted">
                            Fill out the form below and we'll get back to you
                            as soon as possible.
                        </p>

                        <div className="mt-10 grid gap-6">

                            <div>
                                <label className="mb-2 block text-sm text-text-muted">
                                    Full Name
                                </label>

                                <input
                                    name="name"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    placeholder="John Doe"
                                    required
                                    className="w-full rounded-xl border border-border bg-background px-5 py-3 outline-none transition focus:border-primary"
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-sm text-text-muted">
                                    Email Address
                                </label>

                                <input
                                    name="email"
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="john@email.com"
                                    required
                                    className="w-full rounded-xl border border-border bg-background px-5 py-3 outline-none transition focus:border-primary"
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-sm text-text-muted">
                                    Subject
                                </label>

                                <input
                                    name="subject"
                                    value={subject}
                                    onChange={(e) => setSubject(e.target.value)}
                                    placeholder="Partnership Inquiry"
                                    required
                                    className="w-full rounded-xl border border-border bg-background px-5 py-3 outline-none transition focus:border-primary"
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-sm text-text-muted">
                                    Message
                                </label>

                                <textarea
                                    name="message"
                                    rows={7}
                                    value={message}
                                    onChange={(e) => setMessage(e.target.value)}
                                    placeholder="Tell us how we can help..."
                                    required
                                    className="w-full resize-none rounded-xl border border-border bg-background px-5 py-3 outline-none transition focus:border-primary"
                                />
                            </div>

                            <button
                                type="submit"
                                className="mt-2 rounded-xl bg-primary px-8 py-4 font-semibold transition hover:bg-primary-hover"
                            >
                                Send Message
                            </button>

                        </div>

                    </form>

                </div>

            </section>

        </main>
    )
}

export default ContactUs
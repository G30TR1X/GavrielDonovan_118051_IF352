import { Link } from 'react-router-dom'

function Navbar() {
    return (
        <header className="h-20 border-b">
            <nav className="mx-auto flex h-full max-w-7xl items-center justify-between px-6">
                <h1 className="text-xl font-heading">
                    Company
                </h1>

                <div className="flex gap-6">
                    <Link to="/">Home</Link>
                    <Link to="/contact">Contact Us</Link>
                </div>
            </nav>
        </header>
    )
}

export default Navbar
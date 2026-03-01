import { Link } from "react-router";

export function Navbar() {

    return(
        <nav className="bg-primary-500 text-white p-4">
            <div className="flex items-center justify-between px-8">
                <Link to="/"><h1 className="text-lg font-bold">Mint Sales</h1></Link>
                <div className="space-x-4">
                    <Link to="/" className="hover:underline">Dashboard</Link>
                    <Link to="/customers" className="hover:underline">Customers</Link>
                </div>
            </div>
        </nav>
    );
}
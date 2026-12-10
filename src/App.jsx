import Navbar from "./components/Navbar";
import Hero from "./components/Hero";


export default function App() {
    return (
        <div className="min-h-screen bg-gray-950 text-gray-100">
            <Navbar />
            <main>
                <Hero />

            </main>
        </div>
    );
}
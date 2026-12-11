import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Project";


export default function App() {
    return (
        <div className="min-h-screen bg-gray-950 text-gray-100">
            <Navbar />
            <main>
                <Hero />
                <Projects/>
                <About/>

            </main>
        </div>
    );
}
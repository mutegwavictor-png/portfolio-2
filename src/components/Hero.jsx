import {profile} from "../data/portfolio.js";

function Hero(){
    return(
        <section className="flex flex-col items-center justify-center min-h-[80vh] px-6 text-center">
            <h1 className="text-5xl font-bold text-white">{profile.name}</h1>
            <p className="mt-3 text-xl text-gray-400">{profile.role}</p>
            <p mt-4 max-w-md text-gray-300>{profile.tagline}</p>
            <a href="#projects" className="mt-8 px-6 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-500 transition-colors">
                View My Work
            </a>
        </section>
    )
}

export default Hero
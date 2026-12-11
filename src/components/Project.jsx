import { projects } from "../data/portfolio";

function Projects(){
    return(
        <section id="projects" className="max-w-5xl mx-auto px-6 py-24">
            <h2 className="text-3xl font-bold text-white mb-12">Projects</h2>
            <div className="grid gap-6 md:grid-cols-2">
                {projects.map((p)=>
                <article key={p.title} className="p-6 bg-gray-900 border border-gray-800 rounded-xl">
                    <h3 className="text-xl font-semi-bold text-white">{p.title}</h3>
                    <p className="mt-2 text-gray-400">{p.descpyription}</p>
                    <ul className="flex flex-wrap gap-2 mt-4">
                        {p.tech.map((t) =>(
                            <li key={t} className="text-x5 px-3 py-1 bg-gray-800 text-gray-300 rounded-full ">
                                {t}
                            </li>
                        ))}
                    </ul>

                    <div className="flex gap-4 mt-5">
                        <a href="{p.demo}" target="_blank" rel="noreferrer" className="text-emerald-400 hover:underline">
                            Demo
                        </a>
                        <a href="{p.code}" target="_blank" rel="noreferrer" className="text-emerald-400 hover:underline">
                            Code
                        </a>
                    </div>
                </article>
                )}
            </div>
        </section>
    )
}

export default Projects
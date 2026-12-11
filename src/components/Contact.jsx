import {profile} from "../data/portfolio";

function Contact() {
    return(
        <section id="contact" className="max-w-3xl mx-auto px-6 py-24">
            <h2 className="text-3xl font-bold text-white mb-6">Reach me at</h2>
            <p className="text-gray-300">
                Reach me at {" "}
           
            <a href={`malito :${profile.email}`} className="text-emarld-400 hover:underline">
                {profile.email}
            </a>

            </p>

            <ul className="flex gap-6 mt-6">
            {profile.socials.map((s)=>(
                <li key={s.label}>
                    <a href={s.url} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white transtion-colors">
                        {s.label}
                    </a>
                </li>
            ))}
            </ul>
        </section>
    )
}

export default Contact
import { BookOpen, Calendar, Award, Music } from 'lucide-react';

export default function ValueProps() {
    const props = [
        {
            icon: <BookOpen className="w-6 h-6 text-[#8B1E1E]" />,
            title: "Expert Knowledge",
            desc: "Access exclusive articles, research, and insights from renowned Odissi scholars."
        },
        {
            icon: <Calendar className="w-6 h-6 text-[#8B1E1E]" />,
            title: "Event Updates",
            desc: "Never miss a performance, workshop, or festival happening near you."
        },
        {
            icon: <Award className="w-6 h-6 text-[#8B1E1E]" />,
            title: "Opportunities",
            desc: "Find auditions, grant opportunities, and collaborations with other artists."
        },
        {
            icon: <Music className="w-6 h-6 text-[#8B1E1E]" />,
            title: "Resource Library",
            desc: "Explore a curated collection of music, notations, and historical archives."
        }
    ];

    return (
        <section className="py-20 bg-white">
            <div className="max-w-6xl mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Join Kalinga Vriti?</h2>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                        Be part of a thriving ecosystem dedicated to preserving and promoting Odissi dance.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {props.map((prop, i) => (
                        <div key={i} className="p-6 rounded-xl bg-orange-50/50 hover:bg-orange-50 transition-colors border border-orange-100/50">
                            <div className="w-12 h-12 rounded-lg bg-white border border-orange-100 flex items-center justify-center mb-4 shadow-sm">
                                {prop.icon}
                            </div>
                            <h3 className="text-lg font-semibold text-gray-900 mb-2">{prop.title}</h3>
                            <p className="text-gray-600 text-sm leading-relaxed">{prop.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

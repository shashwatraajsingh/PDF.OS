import { useNavigate, useSearchParams } from "react-router-dom";
import { toolsData } from "../lib/toolsData";

export default function ToolsPage() {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const query = searchParams.get("q")?.toLowerCase() || "";

    const filteredTools = Object.entries(toolsData).filter(([id, tool]) =>
        tool.title.toLowerCase().includes(query) ||
        tool.description.toLowerCase().includes(query) ||
        id.toLowerCase().includes(query)
    );

    return (
        <div className="animate-fade-in-up">
            <section className="mb-12">
                <div className="flex justify-between items-end mb-8">
                    <div>
                        <span className="font-headline text-sm font-medium tracking-[0.3em] text-surface-tint uppercase mb-2 block">Directory</span>
                        <h2 className="font-headline text-5xl font-light tracking-tighter text-primary">All <span className="font-black">Tools</span></h2>
                    </div>
                </div>
            </section>

            <section>
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
                    {filteredTools.map(([id, tool]) => (
                        <div
                            key={id}
                            onClick={() => navigate(`/tool/${id}`)}
                            className="glass-card rounded-xl p-6 transition-all group cursor-pointer border border-white/5 bg-[#353534]/40 backdrop-blur-[24px] hover:translate-y-[-2px]"
                        >
                            <div className="w-14 h-14 bg-surface-container-high rounded-lg flex items-center justify-center mb-6 group-hover:bg-surface-tint/10 transition-colors">
                                <span className="material-symbols-outlined text-3xl text-surface-tint">
                                    {tool.icon || 'description'}
                                </span>
                            </div>
                            <h4 className="font-headline text-xl font-bold mb-2">{tool.title}</h4>
                            <p className="text-on-surface-variant text-sm leading-relaxed mb-6 font-light">{tool.description}</p>
                            <div className="flex justify-between items-end">
                                <div className="space-y-2">
                                    <div className="flex gap-2">
                                        <span className="text-[8px] text-outline uppercase tracking-widest border border-outline-variant/30 px-2 py-0.5 rounded">PDF</span>
                                    </div>
                                </div>
                                <span className="material-symbols-outlined text-outline-variant group-hover:text-primary transition-colors">add_circle</span>
                            </div>
                        </div>
                    ))}

                    {filteredTools.length === 0 && (
                        <div className="col-span-full py-20 text-center">
                            <p className="text-on-surface-variant font-headline text-lg">No tools found matching "{query}"</p>
                            <button
                                onClick={() => navigate('/tools')}
                                className="mt-4 text-surface-tint hover:underline"
                            >
                                Clear search
                            </button>
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
}

import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  const tools = [
    { title: "Merge Files", desc: "Combine multiple PDFs and images into a single professional document.", icon: "call_merge", id: "merge" },
    { title: "Split PDF", desc: "Extract specific pages or separate documents by range and size.", icon: "call_split", id: "split" },
    { title: "Remove Pages", desc: "Delete unwanted content to keep your documents focused and lean.", icon: "file_upload_off", id: "remove" },
    { title: "Compress", desc: "Reduce file size while maintaining maximum visual quality for web.", icon: "compress", id: "compress" },
    { title: "PDF to Word", desc: "Convert static PDFs into fully editable Microsoft Word documents.", icon: "picture_as_pdf", id: "pdf-to-word" },
    { title: "Protect", desc: "Apply AES-256 encryption and permission controls to sensitive files.", icon: "enhanced_encryption", id: "protect" },
    { title: "E-Sign", desc: "Sign documents digitally or request signatures with audit trails.", icon: "history_edu", id: "e-sign" },
  ];

  return (
    <div className="animate-fade-in-up">
      <section className="mb-16">
        <div className="flex justify-between items-end mb-8">
          <div>
            <span className="font-headline text-sm font-medium tracking-[0.3em] text-surface-tint uppercase mb-2 block">Dashboard</span>
            <h2 className="font-headline text-5xl font-light tracking-tighter text-primary">Precision <span className="font-black">Tools</span></h2>
          </div>
          <div className="flex gap-4">
            <button className="px-6 py-2 rounded-full border border-theme-outline-variant/30 text-xs font-headline tracking-widest uppercase hover:bg-white/5 transition-all">Recents</button>
            <button className="px-6 py-2 rounded-full border border-theme-outline-variant/30 text-xs font-headline tracking-widest uppercase hover:bg-white/5 transition-all">Favorites</button>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-12 lg:col-span-8 glass-card rounded-xl p-8 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-surface-tint/5 blur-[100px] -mr-32 -mt-32 transition-opacity group-hover:opacity-100 opacity-50"></div>
            <div className="relative z-10 flex h-full items-center gap-12">
              <div className="w-40 h-40 flex items-center justify-center bg-surface-container-low rounded-xl border border-white/5">
                <span className="material-symbols-outlined text-7xl text-surface-tint" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>
              </div>
              <div className="flex-1">
                <div className="flex gap-2 mb-4">
                  <span className="px-3 py-1 bg-primary-container/20 text-on-primary-container rounded-full text-[10px] font-bold tracking-widest uppercase">Smart Feature</span>
                </div>
                <h3 className="font-headline text-3xl font-bold text-white mb-2">Omni-Convert AI</h3>
                <p className="text-on-surface-variant max-w-md leading-relaxed mb-6 font-light">Intelligently transform any document format into high-fidelity PDF/A compliant files with OCR preservation and structural integrity.</p>
                <div className="flex items-center gap-8">
                  <div>
                    <p className="text-[10px] text-outline uppercase tracking-widest mb-1">Input</p>
                    <p className="text-xs font-bold font-headline">DOCX, JPG, XLSX, PPTX</p>
                  </div>
                  <div className="w-px h-8 bg-outline-variant/30"></div>
                  <div>
                    <p className="text-[10px] text-outline uppercase tracking-widest mb-1">Output</p>
                    <p className="text-xs font-bold font-headline text-surface-tint">PDF, PDF/A, OCR-TEXT</p>
                  </div>
                </div>
              </div>
              <button className="bg-primary text-surface p-4 rounded-full transition-transform active:scale-90 hover:scale-110">
                <span className="material-symbols-outlined">arrow_forward</span>
              </button>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-4 bg-surface-container-lowest border border-white/5 rounded-xl p-8">
            <div className="flex justify-between items-start mb-8">
              <span className="font-headline text-[10px] tracking-widest text-outline uppercase">System Capacity</span>
              <span className="material-symbols-outlined text-surface-tint text-sm">bolt</span>
            </div>
            <div className="space-y-6">
              <div>
                <div className="flex justify-between text-[11px] mb-2 uppercase tracking-wider font-medium">
                  <span className="text-on-surface-variant">Cloud Storage</span>
                  <span className="text-primary">82%</span>
                </div>
                <div className="h-1 bg-surface-variant rounded-full overflow-hidden">
                  <div className="h-full bg-surface-tint w-[82%]"></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-[11px] mb-2 uppercase tracking-wider font-medium">
                  <span className="text-on-surface-variant">Processing Power</span>
                  <span className="text-primary">14%</span>
                </div>
                <div className="h-1 bg-surface-variant rounded-full overflow-hidden">
                  <div className="h-full bg-surface-tint w-[14%]"></div>
                </div>
              </div>
            </div>
            <div className="mt-10 pt-8 border-t border-white/5">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-surface-container-low rounded-full flex items-center justify-center">
                  <span className="material-symbols-outlined text-surface-tint text-lg">description</span>
                </div>
                <div>
                  <p className="text-[10px] text-outline uppercase tracking-widest">Active Jobs</p>
                  <p className="text-sm font-bold">4 Files in Queue</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="flex items-center justify-between mb-8">
          <h3 className="font-headline text-lg font-bold tracking-widest uppercase">Essential Operations</h3>
          <div className="w-2/3 h-px bg-gradient-to-r from-outline-variant/40 to-transparent"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {tools.map((tool) => (
            <div
              key={tool.id}
              onClick={() => navigate(`/tool/${tool.id}`)}
              className="glass-card rounded-xl p-6 transition-all group cursor-pointer border border-white/5 hover:translate-y-[-2px]"
            >
              <div className="w-14 h-14 bg-surface-container-high rounded-lg flex items-center justify-center mb-6 group-hover:bg-surface-tint/10 transition-colors">
                <span className="material-symbols-outlined text-3xl text-surface-tint">{tool.icon}</span>
              </div>
              <h4 className="font-headline text-xl font-bold mb-2">{tool.title}</h4>
              <p className="text-on-surface-variant text-sm leading-relaxed mb-6 font-light">{tool.desc}</p>
              <div className="flex justify-between items-end">
                <div className="space-y-2">
                  <div className="flex gap-2">
                    <span className="text-[8px] text-outline uppercase tracking-widest border border-outline-variant/30 px-2 py-0.5 rounded">In: PDF</span>
                    <span className="text-[8px] text-outline uppercase tracking-widest border border-outline-variant/30 px-2 py-0.5 rounded">Out: PDF</span>
                  </div>
                </div>
                <span className="material-symbols-outlined text-outline-variant group-hover:text-primary transition-colors">add_circle</span>
              </div>
            </div>
          ))}

          <div className="glass-card rounded-xl p-6 border-surface-tint/40 bg-surface-tint/5 transition-all group cursor-pointer backdrop-blur-[24px] hover:translate-y-[-2px]">
            <div className="w-14 h-14 bg-surface-tint rounded-lg flex items-center justify-center mb-6">
              <span className="material-symbols-outlined text-3xl text-theme-surface" style={{ fontVariationSettings: "'FILL' 1" }}>add_to_photos</span>
            </div>
            <h4 className="font-headline text-xl font-bold mb-2">Custom Pipeline</h4>
            <p className="text-on-surface-variant text-sm leading-relaxed mb-6 font-light">Chain multiple tools together to create your own automated document workflow.</p>
            <div className="flex justify-between items-end">
              <div className="space-y-2">
                <div className="flex gap-2">
                  <span className="text-[8px] text-surface-tint uppercase tracking-widest border border-surface-tint/30 px-2 py-0.5 rounded">New</span>
                </div>
              </div>
              <span className="material-symbols-outlined text-surface-tint">settings_suggest</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

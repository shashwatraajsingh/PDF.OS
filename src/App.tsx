import { HashRouter, Link, Routes, Route, useNavigate, useLocation, useSearchParams } from "react-router-dom";
import { Menu } from "lucide-react";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "./components/ui/sheet";
import { ErrorBoundary } from "./components/ErrorBoundary";
import Home from "./pages/Home";
import ToolPage from "./pages/ToolPage";
import ToolsPage from "./pages/ToolsPage";
import PipelinePage from "./pages/PipelinePage";
import { useEffect, useLayoutEffect, useRef, useState } from "react";

const Sidebar = ({ onNavigate }: { onNavigate?: () => void }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const go = (path: string) => {
    navigate(path);
    onNavigate?.();
  };

  return (
    <div className="flex h-full flex-col justify-between gap-8 overflow-y-auto overscroll-contain py-8 lg:py-10">
      <div>
        <Link to="/" onClick={onNavigate} className="block px-8 mb-8 lg:mb-12">
          <p className="text-2xl font-black tracking-tighter text-white font-headline">PDF.OS</p>
          <p className="font-headline text-[10px] tracking-widest uppercase text-surface-tint/60 mt-1">Easy PDF Suite</p>
        </Link>
        <nav aria-label="PDF tools" className="space-y-1">
          {[
            { id: 'all', label: 'All Tools', icon: 'grid_view', path: '/tools' },
            { id: 'organize', label: 'Organize', icon: 'folder', path: '/tools?category=organize' },
            { id: 'convert', label: 'Convert', icon: 'sync', path: '/tools?category=convert' },
            { id: 'optimize', label: 'Optimize', icon: 'bolt', path: '/tools?category=optimize' },
            { id: 'security', label: 'Security', icon: 'shield', path: '/tools?category=security' },
            { id: 'edit', label: 'Edit PDF', icon: 'edit', path: '/tools?category=edit' },
            { id: 'pipeline', label: 'Automate', icon: 'auto_fix_high', path: '/pipeline' },
          ].map((item) => {
            const category = new URLSearchParams(location.search).get('category');
            const isActive = item.id === 'pipeline' ? location.pathname === item.path
              : location.pathname === '/tools' && (category ?? 'all') === item.id;
            return (
              <button
                key={item.id}
                onClick={() => go(item.path)}
                aria-current={isActive ? "page" : undefined}
                className={`w-[calc(100%-1.5rem)] mx-3 px-6 py-3.5 flex items-center gap-4 transition-all font-headline font-bold tracking-tight rounded-2xl group ${isActive
                  ? 'bg-surface-tint/10 text-surface-tint border border-surface-tint/20 shadow-[0_0_30px_rgba(0,220,229,0.1)]'
                  : 'text-outline-variant hover:text-white hover:bg-white/5 border border-transparent'
                  }`}
              >
                <span className={`material-symbols-outlined transition-transform group-hover:scale-110 ${isActive ? 'scale-110' : ''}`} style={isActive ? { fontVariationSettings: "'FILL' 1" } : {}}>{item.icon}</span>
                <span className="text-[13px] uppercase tracking-[0.05em]">{item.label}</span>
                {isActive && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-surface-tint shadow-[0_0_10px_rgba(0,220,229,1)]" />}
              </button>
            );
          })}
        </nav>
        <div className="mt-10 px-6">
          <button onClick={() => go('/tools')} className="w-full bg-surface-container-highest text-white py-5 rounded-2xl font-headline font-black text-[11px] tracking-[0.2em] uppercase transition-all hover:scale-[1.02] active:scale-95 shadow-[0_20px_40px_rgba(0,0,0,0.4)] border border-white/5 flex items-center justify-center gap-3">
            <span className="material-symbols-outlined text-[18px]">add_circle</span>
            New Task
          </button>
        </div>
      </div>
      <div className="pb-10 space-y-1">
        {[
          { icon: 'settings', label: 'Settings' },
          { icon: 'help', label: 'Support' },
        ].map(item => (
          <button key={item.label} className="w-[calc(100%-1.5rem)] text-outline-variant hover:text-white mx-3 px-6 py-3.5 transition-all hover:bg-white/5 flex items-center gap-4 font-headline font-bold tracking-tight rounded-2xl opacity-60 hover:opacity-100">
            <span className="material-symbols-outlined">{item.icon}</span>
            <span className="text-[12px] uppercase tracking-wider">{item.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

const Header = () => {
  const [searchParams] = useSearchParams();
  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState(searchParams.get("q") || "");
  const navigate = useNavigate();

  useEffect(() => {
    setSearch(searchParams.get("q") || "");
  }, [searchParams]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const closeOnDesktop = () => { if (desktop.matches) setMenuOpen(false); };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(`/tools?q=${encodeURIComponent(search)}`);
  };

  const handleChange = (val: string) => {
    setSearch(val);
    navigate(`/tools?q=${encodeURIComponent(val)}`, { replace: true });
  };

  return (
    <header className="fixed top-0 right-0 left-0 lg:left-72 z-40 bg-neutral-900/90 lg:bg-neutral-900/20 backdrop-blur-2xl flex items-center justify-between gap-2 px-4 sm:px-6 xl:px-12 h-16 lg:h-20">
      <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
        <SheetTrigger asChild>
          <button type="button" aria-label="Open navigation" className="grid size-11 shrink-0 place-items-center rounded-xl border border-white/10 text-white lg:hidden">
            <Menu size={21} aria-hidden="true" />
          </button>
        </SheetTrigger>
        <SheetContent side="left" aria-describedby={undefined} className="w-[min(18rem,calc(100vw-2rem))] border-white/10 bg-[#131313] p-0 text-white">
          <SheetTitle className="sr-only">PDF.OS navigation</SheetTitle>
          <Sidebar onNavigate={() => setMenuOpen(false)} />
        </SheetContent>
      </Sheet>
      <div className="min-w-0 flex-1 max-w-2xl">
        <form onSubmit={handleSearch} className="relative group">
          <span className="material-symbols-outlined absolute left-3 top-1/2 pointer-events-none -translate-y-1/2 text-outline-variant group-focus-within:text-surface-tint transition-colors">search</span>
          <input
            className="w-full bg-surface-container-lowest border-none rounded-full py-2.5 pl-10 pr-3 text-base lg:text-xs lg:tracking-[0.2em] font-body focus:ring-1 focus:ring-primary-container transition-all placeholder:text-outline-variant/50"
            placeholder="Search tools"
            aria-label="Search tools"
            type="search"
            value={search}
            onChange={(e) => handleChange(e.target.value)}
          />
        </form>
      </div>
      <div className="hidden lg:flex items-center gap-4 xl:gap-6 ml-4 xl:ml-8">
        <button className="text-neutral-400 hover:bg-white/5 rounded-full p-2 transition-all relative">
          <span className="material-symbols-outlined">notifications_none</span>
          <span className="absolute top-2 right-2 w-2 h-2 bg-surface-tint rounded-full"></span>
        </button>
        <div className="h-8 w-px bg-outline-variant/30"></div>
        <div className="flex items-center gap-3 group cursor-pointer">
          <div className="text-right">
            <p className="text-[10px] tracking-widest text-surface-tint uppercase font-headline font-bold">Pro Account</p>
            <p className="text-xs text-on-surface-variant">User</p>
          </div>
          <div className="w-10 h-10 rounded-full border border-surface-tint/20 p-0.5 group-hover:border-surface-tint/50 transition-colors bg-surface-container-low flex items-center justify-center overflow-hidden">
            <img src="/user_avatar.jpg" alt="User" className="w-full h-full rounded-full object-cover" />
          </div>
        </div>
      </div>
    </header>
  );
};

const Workspace = () => {
  const { pathname } = useLocation();
  const mainRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    window.scrollTo(0, 0);
    if (mainRef.current) mainRef.current.scrollTop = 0;
  }, [pathname]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'o') {
        if (!window.location.pathname.includes('/tool/')) return;
        e.preventDefault();
        document.getElementById('global-file-input')?.click();
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  return (
    <div className="min-h-screen bg-surface text-on-surface font-body overflow-hidden">
      <aside className="fixed inset-y-0 left-0 z-50 hidden w-72 border-r border-white/5 bg-gradient-to-b from-[#131313] to-[#0e0e0e] shadow-[20px_0_40px_rgba(0,0,0,0.3)] lg:block">
        <Sidebar />
      </aside>
      <Header />
      <main ref={mainRef} className="min-w-0 pt-24 px-4 pb-10 sm:px-6 lg:ml-72 lg:pt-28 lg:h-dvh lg:overflow-y-auto xl:px-12 bg-surface custom-scrollbar">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/tools" element={<ToolsPage />} />
          <Route path="/pipeline" element={<PipelinePage />} />
          <Route path="/tool/:toolId" element={<ToolPage />} />
        </Routes>
      </main>
      <Link to="/tools" aria-label="Browse tools" className="fixed bottom-10 right-10 hidden w-16 h-16 lg:flex bg-primary-container text-on-primary-container rounded-full items-center justify-center shadow-[0_0_40px_rgba(0,235,245,0.4)] hover:scale-110 active:scale-95 transition-all z-50">
        <span className="material-symbols-outlined text-3xl">add</span>
      </Link>
    </div>
  );
};

const App = () => (
  <ErrorBoundary>
    <HashRouter>
      <Workspace />
    </HashRouter>
  </ErrorBoundary>
);

export default App;

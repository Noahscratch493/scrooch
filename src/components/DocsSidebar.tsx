import { FileText, Package, Sparkles, Play, Info, ChevronDown } from "lucide-react";
import { useState } from "react";

interface DocsSidebarProps {
  activePage: string;
  onNavigate: (page: string) => void;
}

const DocsSidebar = ({ activePage, onNavigate }: DocsSidebarProps) => {
  const [setupOpen, setSetupOpen] = useState(true);

  const isActive = (page: string) => activePage === page;

  return (
    <aside className="w-64 shrink-0 border-r border-border bg-sidebar h-screen sticky top-0 flex flex-col">
      <div className="p-5 border-b border-border">
        <h1 className="text-xl font-bold text-sidebar-foreground tracking-tight">
          <span className="text-primary">Scrooch</span> Docs
        </h1>
      </div>

      <nav className="flex-1 overflow-y-auto p-3 space-y-1">
        <button
          onClick={() => onNavigate("README.md")}
          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all ${
            isActive("README.md")
              ? "bg-sidebar-accent text-primary font-medium"
              : "text-sidebar-foreground hover:bg-sidebar-accent/50"
          }`}
        >
          <FileText className="h-4 w-4 shrink-0" />
          📝 Intro
        </button>

        {/* Setup group */}
        <div>
          <button
            onClick={() => setSetupOpen(!setupOpen)}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-sidebar-foreground hover:bg-sidebar-accent/50 transition-all"
          >
            <Package className="h-4 w-4 shrink-0" />
            📁 Setup
            <ChevronDown className={`h-3.5 w-3.5 ml-auto transition-transform ${setupOpen ? "" : "-rotate-90"}`} />
          </button>
          {setupOpen && (
            <div className="ml-4 pl-3 border-l border-border space-y-0.5 mt-0.5">
              <button
                onClick={() => onNavigate("setup/v2.md")}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all ${
                  isActive("setup/v2.md")
                    ? "bg-sidebar-accent text-primary font-medium"
                    : "text-sidebar-foreground hover:bg-sidebar-accent/50"
                }`}
              >
                📦 Scrooch 2
              </button>
              <button
                onClick={() => onNavigate("setup/v3.md")}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all ${
                  isActive("setup/v3.md")
                    ? "bg-sidebar-accent text-primary font-medium"
                    : "text-sidebar-foreground hover:bg-sidebar-accent/50"
                }`}
              >
                🆕 Scrooch 3
              </button>
            </div>
          )}
        </div>

        <button
          onClick={() => onNavigate("demos.md")}
          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all ${
            isActive("demos.md")
              ? "bg-sidebar-accent text-primary font-medium"
              : "text-sidebar-foreground hover:bg-sidebar-accent/50"
          }`}
        >
          <Play className="h-4 w-4 shrink-0" />
          ▶️ Live Demos
        </button>

        <button
          onClick={() => onNavigate("about.md")}
          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all ${
            isActive("about.md")
              ? "bg-sidebar-accent text-primary font-medium"
              : "text-sidebar-foreground hover:bg-sidebar-accent/50"
          }`}
        >
          <Info className="h-4 w-4 shrink-0" />
          ❔ About
        </button>
      </nav>

      <div className="p-4 border-t border-border">
        <p className="text-xs text-muted-foreground">
          Built with 💛 by the Scrooch team
        </p>
      </div>
    </aside>
  );
};

export default DocsSidebar;
